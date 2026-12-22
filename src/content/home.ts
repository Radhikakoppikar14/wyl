/** All home-page copy and media. Edit here; HomePage.tsx only handles layout and behaviour. */
import type { ImageSlot, MediaSlot } from '../types/media';

const image = (id: string, file: string, alt: string, caption: string, extra: Partial<ImageSlot> = {}): ImageSlot => ({
  type: 'image',
  id,
  src: `/assets/${file}`,
  alt,
  caption,
  aspect: '3:2',
  motionPreset: 'fade',
  ...extra,
});

export const INTRO = {
  title: 'Put the scroll down. Pick your day up.',
  lead: 'WYL is a free utility that shows where your scrolling time goes, so you can spend more of it on people and plans.',
  cta: 'Get WYL free',
};

export const SLIDES: (MediaSlot & { tag: string; headline: string })[] = [
  {
    ...image('friends', 'friends.jpg', 'Friends laughing over coffee at an outdoor table, no phones in hand', 'Stay for the whole conversation.', { aspect: '16:9', motionPreset: 'settle' }),
    tag: 'Friends',
    headline: 'Friends over feeds',
  },
  {
    ...image('weekends', 'coast.jpg', 'Four friends walking a coastal trail at golden hour', 'Walk far enough to forget your phone.', { aspect: '16:9', motionPreset: 'settle' }),
    tag: 'Weekends',
    headline: 'Weekend escapes',
  },
  {
    ...image('hobbies', 'quiet.jpg', 'A woman reading and writing on a sofa beside a bright window', 'Read a page. Draw something. Sit a while.', { aspect: '16:9', motionPreset: 'settle' }),
    tag: 'Hobbies',
    headline: 'Quiet hobbies back',
  },
  {
    type: 'video',
    id: 'park',
    src: '/assets/park.mp4',
    poster: '/assets/park-poster.jpg',
    alt: 'Three friends walking through a sunlit park',
    caption: 'Ten minutes outside still counts.',
    aspect: '16:9',
    motionPreset: 'fade',
    tag: 'In motion',
    headline: 'Step outside',
  },
];

export interface Stage {
  id: 'why' | 'slipups' | 'recovery' | 'instead';
  title: string;
  teaser: string;
  heading: string;
  body: string;
  points: [string, string][];
  media: ImageSlot;
}

export const STAGES: Stage[] = [
  {
    id: 'why',
    title: 'Why use it',
    teaser: 'Seeing beats guessing.',
    heading: 'Willpower is a lot to ask at 11 pm',
    body: 'One more video turns into an hour. WYL is free and keeps count for you, so you can decide with the real number in front of you.',
    points: [
      ['It shows the time', 'See which of your chosen apps took the day.'],
      ['It stays calm', 'No scolding and no locked screens.'],
      ['It stays private', 'No account needed, and your totals stay on your phone.'],
    ],
    media: image('stage-why', 'pause.jpg', 'A man leaning back from his desk, looking out over a city', 'A minute to look up.'),
  },
  {
    id: 'slipups',
    title: 'Slip-ups',
    teaser: 'Where scrolling creeps in.',
    heading: 'It usually starts in a gap',
    body: 'Slip-ups are ordinary. Knowing your usual ones makes them easier to catch.',
    points: [
      ['Late commute', 'Tired, by the window, thumb already moving.'],
      ['In bed', '“Five minutes” after the lights go off.'],
      ['At meals', 'Everyone together, each on a screen.'],
      ['At study or work', 'One alert, then a long detour.'],
      ['In queues', 'The phone is out before you decide.'],
    ],
    media: image('stage-slipups', 'commute.jpg', 'A tired man looking at his phone by a train window at dusk', 'The ride home.'),
  },
  {
    id: 'recovery',
    title: 'Recovery',
    teaser: 'Step back without guilt.',
    heading: 'A missed day is only a missed day',
    body: 'You don’t need a perfect week. Set a gentle goal, check in, and start again when you slip.',
    points: [
      ['Notice', 'Check today’s time against your usual day.'],
      ['Choose', 'Set one limit you can keep. Change it whenever you like.'],
      ['Restart', 'Begin again tomorrow. There are no streak penalties.'],
    ],
    media: image('stage-recovery', 'rest.jpg', 'A man resting with a cup and an open book on a deck by the sea', 'Back to your own pace.'),
  },
  {
    id: 'instead',
    title: 'What to do instead',
    teaser: 'Something better within reach.',
    heading: 'Have the next thing ready',
    body: 'It’s easier to put the phone down when something else is waiting.',
    points: [
      ['Catch up with a friend', 'Call, or ask them over for tea.'],
      ['Step outside', 'A short walk is enough.'],
      ['Pick up a quiet hobby', 'Reading, sketching, cooking or music.'],
      ['Move with others', 'Join a yoga class or a weekend game.'],
    ],
    media: image('stage-instead', 'read.jpg', 'A woman reading on a blanket in a park while friends play behind her', 'An afternoon in the park.'),
  },
];

export interface Moment {
  id: string;
  label: string;
  then: ImageSlot | (Omit<ImageSlot, 'src'> & { src: null });
  now: ImageSlot;
}

export const MOMENTS: Moment[] = [
  {
    id: 'commute',
    label: 'After work',
    then: image('then-commute', '', 'A man in a black shirt looking at his phone', 'The trip home, scrolling until your stop.', { src: 'https://images.unsplash.com/photo-1585577517704-f3d6f8023665?fm=jpg&q=75&w=1400&auto=format&fit=crop' }),
    now: image('now-coffee', 'friends-at-home.jpg', 'Friends chatting over pizza in a living room', 'An evening in with friends.'),
  },
  {
    id: 'ride',
    label: 'Time off',
    then: image('then-bus', '', 'A man on a sofa looking at his phone', 'Staring at the feed while the day goes by.', { src: 'https://images.unsplash.com/photo-1758598497143-84a0cfdc9958?fm=jpg&q=75&w=1400&auto=format&fit=crop' }),
    now: image('now-walk', 'travel.jpg', 'A woman walking along a seaside promenade', 'A walk by the sea, eyes up.'),
  },
  {
    id: 'night',
    label: 'At home',
    then: image('then-sofa', 'sofa.jpg', 'A woman scrolling on her phone on the sofa late at night', 'Half the evening gone before you noticed.'),
    now: image('now-read', 'hobby.jpg', 'A woman with a notebook in a garden chair', 'A notebook, a chair, some quiet.'),
  },
];

/** Closing section: two short clips the visitor switches between. */
const scene = (id: string, file: string, alt: string, button: string, headline: string, caption: string) => ({
  type: 'video' as const,
  id,
  src: `/assets/${file}.mp4`,
  poster: `/assets/${file}-poster.jpg`,
  alt,
  aspect: '16:9' as const,
  motionPreset: 'fade' as const,
  button,
  headline,
  caption,
});

export const CHOICE = [
  scene('scrolling', 'commute', 'A woman looking at her phone beside a bus window on a rainy evening', 'Keep scrolling', 'One more video, and the evening is gone.', 'The street, the people and the plans can all wait, apparently.'),
  scene('lookup', 'cafe', 'Three friends talking and laughing over coffee outdoors', 'Look up', 'Save your evening for the people in it.', 'Put the phone away and pull up a chair.'),
];

/** "Why WYL" section: helpful use against draining use, and what each costs or gives back. */
export const WHY_WYL = {
  title: 'Why use WYL?',
  lead: 'Your phone isn’t the problem. Losing hours on it without noticing is. WYL helps you tell the two apart.',
  good: {
    title: 'Phone time that helps',
    items: ['Calling someone you miss', 'Learning something you chose to learn', 'Maps, payments, tickets and work', 'A show you picked, then switched off'],
  },
  bad: {
    title: 'Phone time that takes',
    items: ['Opening an app without knowing why', '“One more reel” long past bedtime', 'Checking the feed while someone is talking', 'Feeling tired or behind when you finally stop'],
  },
  year: {
    hours: 365,
    before: 'Just one hour of scrolling a day adds up to',
    after: 'hours a year. That is about 15 full days of your life, and they are yours to spend.',
  },
  own: {
    title: 'Give some of that time to yourself',
    text: 'Sleep a little earlier. Take the walk. Finish the book. Sit with your family without a screen in between. Start with ten minutes today.',
  },
};

export const AREAS = [
  {
    id: 'sleep',
    label: 'Sleep',
    media: image('area-sleep', '', 'A woman in bed with her face lit by a screen', 'Sleep', { src: 'https://images.unsplash.com/photo-1675510183225-76c920848c29?fm=jpg&q=75&w=1400&auto=format&fit=crop' }),
    drain: 'The clock moves past bedtime and the morning starts tired.',
    gain: 'Put the phone down earlier and wake with more in the tank.',
  },
  {
    id: 'focus',
    label: 'Focus',
    media: image('area-focus', '', 'A woman working at a desk in a room full of plants', 'Focus', { src: 'https://images.unsplash.com/photo-1768471125958-78556538fadc?fm=jpg&q=75&w=1400&auto=format&fit=crop' }),
    drain: 'Every alert pulls you away, and getting back takes effort.',
    gain: 'Finish one thing properly, then enjoy your break.',
  },
  {
    id: 'people',
    label: 'People',
    media: image('area-people', '', 'A family eating together at the table', 'People', { src: 'https://images.unsplash.com/photo-1576089073624-b5751a8f4de9?fm=jpg&q=75&w=1400&auto=format&fit=crop' }),
    drain: 'You are in the room but miss half of what was said.',
    gain: 'Listen, laugh and remember the evening.',
  },
  {
    id: 'you',
    label: 'You',
    media: image('area-you', '', 'A man playing a guitar indoors', 'Time for yourself', { src: 'https://images.unsplash.com/photo-1525204016358-717c1c37382f?fm=jpg&q=75&w=1400&auto=format&fit=crop' }),
    drain: 'Hobbies and plans keep waiting for “someday”.',
    gain: 'Make room for the thing you keep saying you will do.',
  },
];