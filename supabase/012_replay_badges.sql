-- =====================================================================
-- SkillUp - 012 - Replays can still earn or upgrade the badge
-- Run after 011_badge_names.sql. Safe to run again.
--
-- Problem: a low score still "passes" some games (Positions/Rules always,
-- Timing at 3 of 5 = 60%), but a badge needs 70%+. After that pass every
-- replay was practice (008) and could never give the badge, even at 100%.
-- The Sport Final had the same problem after a first score under 70%.
--
-- Now a replay (practice) still gives NO points and changes no pass,
-- but a better score gives or upgrades the badge. _award_badge never
-- lowers a badge, so a worse replay changes nothing.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. CHALLENGES (same as 008, plus the badge on practice)
-- ---------------------------------------------------------------------

create or replace function public._finish_challenge(p_attempt bigint, p_score int, p_passed boolean, p_result jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_att   challenge_attempts%rowtype;
  v_lvl   challenge_levels%rowtype;
  v_pts   int := 0;
  v_badge text;
  v_tier  text;
begin
  select * into v_att from challenge_attempts where id = p_attempt;
  select * into v_lvl from challenge_levels where id = v_att.challenge_level_id;
  select id into v_badge from badges
   where sport_id = v_lvl.sport_id and source = 'challenge' and challenge_type = v_lvl.challenge_type;

  if p_passed and not v_att.practice then
    insert into challenge_passes (user_id, challenge_level_id, best_score_pct)
    values (v_att.user_id, v_lvl.id, p_score)
    on conflict (user_id, challenge_level_id) do update
      set best_score_pct = greatest(challenge_passes.best_score_pct, excluded.best_score_pct);
    v_pts  := _award(v_att.user_id, v_lvl.points, 'Passed a challenge level', 'level:' || v_lvl.id);
    v_tier := _award_badge(v_att.user_id, v_badge, p_score);
  else
    if p_passed then                       -- practice: badge only, no points
      v_tier := _award_badge(v_att.user_id, v_badge, p_score);
    end if;
    insert into activity_days (user_id, day) values (v_att.user_id, manila_today()) on conflict do nothing;
  end if;

  update challenge_attempts
     set result = p_result, score_pct = p_score, passed = p_passed,
         points_awarded = v_pts, finished_at = now()
   where id = p_attempt;

  return jsonb_build_object(
    'finished', true, 'passed', p_passed, 'score_pct', p_score, 'points_awarded', v_pts,
    'badge_tier', v_tier, 'level', v_lvl.level, 'attempt_id', p_attempt, 'practice', v_att.practice);
end $$;

-- ---------------------------------------------------------------------
-- 2. SPORT FINAL (same as 008, the badge now also counts on a retake)
-- ---------------------------------------------------------------------

create or replace function public.finish_quiz(p_attempt bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_user uuid := require_user(); v_att quiz_attempts%rowtype; v_score int; v_tier text; v_badge text;
begin
  select * into v_att from quiz_attempts where id = p_attempt and user_id = v_user for update;
  if not found then raise exception 'Quiz not found'; end if;
  if v_att.finished_at is not null then return jsonb_build_object('attempt_id', v_att.id); end if;
  if (select count(*) from jsonb_object_keys(v_att.answers)) < v_att.total then
    raise exception 'Answer every question first';
  end if;

  v_score := round(100.0 * v_att.correct_count / v_att.total);
  v_tier  := tier_for(v_score);
  select id into v_badge from badges where sport_id = v_att.sport_id and source = 'quiz';
  if v_tier is not null then perform _award_badge(v_user, v_badge, v_score); end if;

  update quiz_attempts set score_pct = v_score, badge_tier = v_tier, finished_at = now() where id = p_attempt;
  return jsonb_build_object('attempt_id', v_att.id);
end $$;

-- ---------------------------------------------------------------------
-- 3. BACKFILL: learners who already got a good score on a replay
-- (_award_badge ignores scores under 70 and never lowers a badge)
-- ---------------------------------------------------------------------

select public._award_badge(x.user_id, x.badge_id, x.best)
  from (select a.user_id, b.id as badge_id, max(a.score_pct) as best
          from public.challenge_attempts a
          join public.challenge_levels l on l.id = a.challenge_level_id
          join public.badges b on b.sport_id = l.sport_id and b.source = 'challenge'
                              and b.challenge_type = l.challenge_type
         where a.passed and a.finished_at is not null and a.score_pct is not null
         group by a.user_id, b.id) x;

select public._award_badge(x.user_id, x.badge_id, x.best)
  from (select a.user_id, b.id as badge_id, max(a.score_pct) as best
          from public.quiz_attempts a
          join public.badges b on b.sport_id = a.sport_id and b.source = 'quiz'
         where a.finished_at is not null and a.score_pct is not null
         group by a.user_id, b.id) x;

-- ---------------------------------------------------------------------
-- 4. PERMISSIONS (same as 008)
-- ---------------------------------------------------------------------

revoke execute on function public._finish_challenge(bigint, int, boolean, jsonb) from public, anon, authenticated;
revoke execute on function public.finish_quiz(bigint) from public, anon;
grant  execute on function public.finish_quiz(bigint) to authenticated;
