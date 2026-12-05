// DATA LAYER · fixed wording for the lesson, quiz and results screens (same for every learner).

export const SPORT_IDS = ['basketball', 'volleyball', 'soccer'];

// Lesson step tabs. Hidden on the lesson page until Try it, Quick check and Play are built
// (only Learn exists); kept here so the tabs can come back.
export const STEPS = [
  { id: 'learn', label: 'Learn' },
  { id: 'try',   label: 'Try it' },
  { id: 'check', label: 'Quick check' },
  { id: 'play',  label: 'Play' },
];

// Must match the amounts in supabase/schema.sql (_award calls).
export const LESSON_POINTS = 10;            // finish_lesson() in supabase/003_learn_quiz.sql
export const WAYS_TO_EARN = [
  ['Finish a lesson', `+${LESSON_POINTS}`],
  ['Correct quiz answer', '+5'],
  ['Pass a challenge level', '+20'],
];

// What the sidebar says each lesson's activity is (lesson 1 has no challenge).
export const ACTIVITY_LABEL = {
  none: 'Quiz + drill',
  positions: 'Drag-and-drop court positions',
  rules: 'Clickable rule scenarios',
  timing: null,            // uses the level title, e.g. "Timing bar: free throw"
  play: 'Choose your play cards',
};

// Sports that word an activity differently (checked before ACTIVITY_LABEL).
export const ACTIVITY_LABEL_BY_SPORT = {
  volleyball: { positions: 'Drag-and-drop court zones' },
  soccer: { positions: 'Drag-and-drop field positions' },
};

export const COACH_TIPS = {
  learn: 'Tap every card to tick it off as you read.',
  try: 'Give it a go. You can try as many times as you like!',
  check: 'Pick the best answer. Wrong ones show you why.',
  play: 'Put it all together and play!',
};

export const QUIZ_PASS_PCT = 70;

// Shown on a finished lesson, a passed challenge level or a retaken Sport Final (008_replay_practice.sql).
export const PRACTICE_TEXT = 'Practice mode · you already earned the rewards here.';
// Challenges and the Sport Final: a replay gives no points, but a better score still upgrades the badge (012).
export const PRACTICE_BADGE_TEXT = 'Practice mode · no points, but a better score can still upgrade your badge.';
export const PRACTICE_RESULT = 'Practice run · no points this time.';

// Badge tiers (same cut-offs as tier_for() in supabase/schema.sql).
export const TIERS = [
  { id: 'bronze', label: 'Bronze', min: 70, range: '70–84%' },
  { id: 'silver', label: 'Silver', min: 85, range: '85–99%' },
  { id: 'gold',   label: 'Gold',   min: 100, range: '100%' },
];
