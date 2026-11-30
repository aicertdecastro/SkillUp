-- =====================================================================
-- SkillUp - 011 - Names for the last 3 placeholder badges
-- Run after 010_soccer_challenges.sql. Safe to run again.
-- seed.sql called these 'TODO ...'; 009 and 010 named the volleyball and soccer
-- challenge badges. Names picked by the team.
-- =====================================================================

update public.badges b
   set name = v.name
  from (values
    ('bb-playmaker', 'Playmaker'),     -- Basketball, Choose your play challenge
    ('bb-final',     'Hoop Hero'),     -- Basketball Sport Final
    ('sc-final',     'Goal Getter')    -- Soccer Sport Final
  ) as v(id, name)
 where b.id = v.id;

-- Check (optional):
-- select id, name from public.badges where name like 'TODO%';   -- 0 rows
-- select id, name from public.badges order by sport_id, id;
