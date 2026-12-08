// dummy data

const img = (seed, w = 800, h = 450) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const categories = ['Home', 'World', 'Politics', 'Business', 'Technology', 'Science', 'Health', 'Sports', 'Entertainment'];

export const latestNews = [
  { id: 1, title: 'Global leaders gather for climate summit', time: '10 mins ago', desc: 'Talks focus on emissions targets and funding for developing nations.' },
  { id: 2, title: 'Markets rally as inflation cools', time: '25 mins ago', desc: 'Stocks climb after new figures show prices rising more slowly.' },
  { id: 3, title: 'New vaccine trial shows promise', time: '1 hour ago', desc: 'Early results suggest strong protection against seasonal flu.' },
  { id: 4, title: 'City unveils plan for green transport', time: '2 hours ago', desc: 'Electric buses and new cycle lanes to roll out next year.' },
  { id: 5, title: 'Championship final ends in dramatic win', time: '3 hours ago', desc: 'A late goal secured the title in front of a record crowd.' },
  { id: 6, title: 'Space agency announces lunar mission', time: '4 hours ago', desc: 'Crewed landing planned within the next five years.' },
];

export const featured = {
  title: 'Historic agreement reached after marathon overnight talks',
  desc: 'Negotiators from more than 40 countries agreed a landmark deal early on Monday, ending weeks of deadlock. Officials say the agreement will reshape trade and energy policy for the next decade.',
  author: 'By Sarah Ahmed, World Affairs Correspondent',
  time: '8 December 2026, 09:30',
  image: img('summit', 1200, 650),
};

export const newsCards = [
  { id: 1, tag: 'Business', title: 'Tech giant reports record quarterly profit', image: img('business1') },
  { id: 2, tag: 'Science', title: 'Researchers discover new species in rainforest', image: img('forest') },
  { id: 3, tag: 'Health', title: 'Study links daily walks to longer life', image: img('walk') },
  { id: 4, tag: 'Politics', title: 'Parliament debates new housing bill', image: img('parliament') },
];

export const trending = [
  'Storm warnings issued across northern regions',
  'Celebrity chef opens first restaurant abroad',
  'Electric car sales overtake petrol for first time',
  'Local team promoted after 30-year wait',
  'Scientists explain this year\'s unusual weather',
];

export const liveUpdates = [
  { time: '09:45', text: 'Minister to give statement at 11:00' },
  { time: '09:20', text: 'Train services resume after delays' },
  { time: '08:55', text: 'Airport reopens following fog' },
];

export const related = ['What the new deal means for you', 'Timeline: How talks unfolded', 'Analysis: Winners and losers'];

export const videos = [
  { id: 1, title: 'Inside the newest space station module', duration: '3:12', image: img('space') },
  { id: 2, title: 'How floods changed a small town', duration: '4:45', image: img('flood') },
  { id: 3, title: 'Behind the scenes at the film festival', duration: '2:30', image: img('film') },
  { id: 4, title: 'The robots learning to cook', duration: '5:05', image: img('robot') },
];

export const worldNews = [
  { id: 1, region: 'Europe', title: 'Elections set for spring after coalition collapse', image: img('europe') },
  { id: 2, region: 'Asia', title: 'High-speed rail link opens between major cities', image: img('train') },
  { id: 3, region: 'Africa', title: 'Solar farm to power a million homes', image: img('solar') },
  { id: 4, region: 'Americas', title: 'Wildfire season ends earlier than expected', image: img('wildfire') },
];

export const techNews = [
  { id: 1, title: 'AI assistants arrive on budget phones', desc: 'Cheaper devices get smart features once limited to flagships.', image: img('phone') },
  { id: 2, title: 'Quantum computer breaks new record', desc: 'Engineers say practical uses are now closer than ever.', image: img('quantum') },
];

export const businessNews = [
  { id: 1, title: 'Interest rates held for third month', desc: 'Central bank signals cuts could come next year.', image: img('bank') },
  { id: 2, title: 'Retail sales surge ahead of holidays', desc: 'Shoppers spend more online than in previous years.', image: img('shopping') },
];
