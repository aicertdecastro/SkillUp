export const SPORT_IDS = ['basketball', 'volleyball', 'soccer'];

export const STEPS = [
  { id: 'learn', label: 'Learn' },
  { id: 'try',   label: 'Try it' },
  { id: 'check', label: 'Quick check' },
  { id: 'play',  label: 'Play' },
];

export const LESSON_POINTS = 10;
export const WAYS_TO_EARN = [
  ['Finish a lesson', `+${LESSON_POINTS}`],
  ['Correct quiz answer', '+5'],
  ['Pass a challenge level', '+20'],
];

export const ACTIVITY_LABEL = {
  none: 'Quiz + drill',
  positions: 'Drag-and-drop court positions',
  rules: 'Clickable rule scenarios',
  timing: null,
  play: 'Choose your play cards',
};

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

export const PRACTICE_TEXT = 'Practice mode · you already earned the rewards here.';
export const PRACTICE_BADGE_TEXT = 'Practice mode · no points, but a better score can still upgrade your badge.';
export const PRACTICE_RESULT = 'Practice run · no points this time.';

export const TIERS = [
  { id: 'bronze', label: 'Bronze', min: 70, range: '70–84%' },
  { id: 'silver', label: 'Silver', min: 85, range: '85–99%' },
  { id: 'gold',   label: 'Gold',   min: 100, range: '100%' },
];
