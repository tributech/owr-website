// Shared content for the Live Round Draw page (OWR-1301) and its preview variants.
// Every image and the clip are real captures of the Battle Board round draw components,
// rendered with demo data: the players, lists and event are made up.
import type { FeatureSection } from '../components/FeatureRows.astro';

const IMG = '/images/live-round-draw';

export const media = {
  videoMp4: `${IMG}/live-round-draw.mp4`,
  videoWebm: `${IMG}/live-round-draw.webm`,
  poster: `${IMG}/poster.jpg`,
  og: `${IMG}/og.jpg`,
  matchDark: `${IMG}/board-match-dark.webp`,
  matchLight: `${IMG}/board-match-light.webp`,
  matchLists: `${IMG}/board-match-lists.webp`,
  title: `${IMG}/board-title.webp`,
  overview: `${IMG}/board-overview.webp`,
  tally: `${IMG}/board-tally.webp`,
  phone: `${IMG}/vote-phone.webp`,
  card: `${IMG}/draw-card.webp`,
};

export const videoAlt =
  'The Battle Board round 1 draw: the title card, then tables 1 to 3 revealed one at a time with a sword clash, then the pairings so far';

export const pageTitle = 'Live Round Draw - Old World Rankings';
export const pageDescription =
  'Reveal your round 1 pairings live on the Battle Board, one table at a time, on the venue screen and your stream. The crowd votes on every table from their phones. An OWR Pro feature for tournament organisers.';

export const steps = [
  { number: '1', label: 'Start' },
  { number: '2', label: 'Reveal' },
  { number: '3', label: 'Vote' },
  { number: '4', label: 'Publish' },
];

export const sections: FeatureSection[] = [
  {
    pill: 'The reveal',
    title: 'Round 1, One Table at a Time',
    body: 'Round 1 is paired as normal and held back. You reveal it table by table from your dashboard, and every screen showing the Battle Board follows: the TV at the venue, your stream, and anyone watching from home.',
    points: [
      ['Reveal the next table', 'step back, or jump to any table'],
      ['Five reveal animations', 'sword clash, slot-machine table, card flip, name scramble, or none'],
      ['A reloaded screen picks up', 'on the table you are showing'],
    ],
    image: media.matchLists,
    alt: 'Table 2 revealed on the Battle Board: both players with their ranks and army lists, and 2 of 8 tables drawn',
    wide: true,
  },
  {
    pill: 'The matchup',
    title: 'Both Players and Their Lists',
    body: 'Each table shows both players with their faction, their regional and world rank, a faction rank if they hold one, and how many events and games they have on OWR. Their army lists sit underneath and scroll by themselves, or you scroll them from the dashboard.',
    points: [
      ['Grudge matches', 'are flagged when two players registered a grudge'],
      ['Lists go public', 'as their table is revealed'],
      ['All four Battle Board themes', 'dark, light, and a high contrast version of each'],
    ],
    image: media.matchLight,
    alt: 'A grudge match on table 3 on the light Battle Board theme, with both army lists and the crowd vote',
    wide: true,
  },
  {
    pill: 'Crowd voting',
    title: 'Everyone Watching Gets a Vote',
    body: 'Turn on crowd voting and the board shows a QR code and a 4 digit code. Anyone signed in to OWR can pick who wins each table and react to each list from their phone while you keep revealing.',
    points: [
      ['Who will win', 'shown on the board as a live tug of war'],
      ['11 reactions', 'from Cheese and Spicy to Glass hammer and Points denial'],
      ['No app needed', 'the vote page opens in the phone browser'],
    ],
    image: media.phone,
    alt: 'The vote page on a phone: table 6 with a pick to win for each player and reaction buttons like Cheese, Spicy and Big brain',
  },
  {
    pill: 'Your controls',
    title: 'Run It From the Battle Board Tab',
    body: 'The Round 1 Live Draw card on your dashboard drives the whole thing. When every table is out, publish the pairings and end the draw, and the Battle Board goes back to the round timer.',
    points: [
      ['Title card and All pairings', 'to open and close the show'],
      ['Close voting on a table', 'or hide the results until it closes'],
      ['Copy vote link', 'for your stream chat or Discord'],
    ],
    image: media.card,
    alt: 'The Round 1 Live Draw card: Prev, Reveal next table, All pairings, Title card, Final tally, jump to table, End draw and the crowd voting controls',
    wide: true,
  },
  {
    pill: 'Final tally',
    title: 'The Crowd Has Spoken',
    body: 'After the last table, put up the final tally: who the crowd picks to win the event, the player most backed to win their game, and a crowd favourite for each reaction.',
    points: [
      ['Just for fun', 'votes never touch scoring or soft scores'],
      ['Crowd favourites', 'like Cheesiest, Spiciest and Built like a brick'],
    ],
    image: media.tally,
    alt: 'The final tally scene: a podium of the crowd pick to win, Most backed to win their game, and crowd favourites for each reaction',
    wide: true,
  },
];

export const reactions = [
  { emoji: '🧀', label: 'Cheese' },
  { emoji: '🌐', label: 'Meta' },
  { emoji: '🔥', label: 'Spicy' },
  { emoji: '🎨', label: 'Creative' },
  { emoji: '🧸', label: 'Fluffy' },
  { emoji: '🧠', label: 'Big brain' },
  { emoji: '🤡', label: 'YOLO' },
  { emoji: '🪨', label: 'Brick' },
  { emoji: '🔨', label: 'Glass hammer' },
  { emoji: '🏃', label: 'Avoidance' },
  { emoji: '🛡️', label: 'Points denial' },
];

// The scenes a TO can put on the board during the draw, in show order.
export const scenes = [
  { id: 'title', label: 'Title card', caption: 'Open with your event, the round and how many tables are coming.', image: media.title, alt: 'The title card: the event thumbnail and ROUND 1 DRAW, 8 tables' },
  { id: 'reveal', label: 'A table', caption: 'Each table with both players, their ranks and their lists.', image: media.matchLists, alt: 'Table 2 revealed with both players and their army lists' },
  { id: 'vote', label: 'Crowd vote', caption: 'The QR code, the vote code and the crowd tug of war, live.', image: media.matchDark, alt: 'Table 6 with the scan to vote QR code, 21% against 79% to win, and reactions on each list' },
  { id: 'pairings', label: 'All pairings', caption: 'Every table drawn so far, in one list.', image: media.overview, alt: 'Round 1 pairings: 6 of 8 tables drawn, with a grudge match flagged on table 3' },
  { id: 'tally', label: 'Final tally', caption: 'Who the crowd backs to win, and the crowd favourites.', image: media.tally, alt: 'The final tally: the crowd pick to win and the crowd favourites' },
];

export const faqs = [
  { q: 'Which rounds can I draw live?', a: 'Round 1 of a singles event. Later rounds are paired from results, so they publish the normal way.' },
  { q: 'Do I need OWR Pro?', a: 'Yes. Live Round Draw and crowd voting are Pro features for tournament organisers. Hosting your event on OWR is free.' },
  { q: 'Can I stream it?', a: 'Yes. Add your Battle Board link to OBS as a browser source at 1920x1080. The stream, the venue screen and your dashboard stay in step.' },
  { q: 'Who can vote?', a: 'Anyone signed in to OWR, players at the table included. People who are not signed in still see the live results, with a button to sign in and vote.' },
  { q: 'Do votes change anything?', a: 'No. They are just for fun and never count towards scoring or soft scores.' },
];
