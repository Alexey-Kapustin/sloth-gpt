import { initialChatId } from '@/entities/chat/model/constants';
import type { Chat, Message, Period } from '@/entities/chat/model/types';

const today = [
  'How to be a better person?',
  'Hacking FBI server with linux',
  'How to get rich from youtube as an influencer',
  'Help me with web development tasks from client',
  'REACT NEXTJS Tutorial',
  'Ideas for a weekend trip',
  'Book recommendations',
  'An introduction to typography',
  'Planning a portfolio',
  'Exploring modern museums',
  'Sketching a city skyline',
  'Learning a new language',
];

const previous = [
  'Mobile app prototypes library',
  'ROM Types and uses',
  'Fix SSL/TLS Error',
  'Platform template for developers',
  'Mobile development with golang',
];
const topics = [
  'Design',
  'Architecture',
  'Fiction',
  'Travel',
  'React',
  'Typography',
  'Photography',
  'Music',
  'Art',
  'Research',
  'Writing',
  'History',
];
const formats = [
  'reading list',
  'project ideas',
  'notes',
  'workshop',
  'references',
  'questions',
  'examples',
  'study plan',
  'discussion',
  'review',
];
const archive = [
  ...previous,
  ...topics.flatMap((topic) => formats.map((format) => `${topic} ${format}`)),
].slice(0, 118);

const opening: Message[] = [
  {
    id: 'm1',
    role: 'user',
    time: '02:22 AM',
    text: 'do androids truly dream of electric sheeps or not?',
  },
  {
    id: 'm2',
    role: 'assistant',
    time: '02:22 AM',
    text: 'The question of whether androids dream of electric sheep is the title and central theme of the science fiction novel  Do Androids Dream of Electric Sheep? by Philip K. Dick.',
    points: [
      'The book explores a world where androids are indistinguishable from humans except for a lack of empathy. The story follows Rick Deckard, a bounty hunter who tracks down rogue androids.',
      "The title refers to the  empathy test used to distinguish between humans and androids. The test involves administering a fictional scenario and evaluating the subject's emotional response. Electric sheep are rare, real animals that people own as status symbols. Owning one is seen as a sign of empathy and a connection to the natural world.",
      'The book never definitively answers the question of whether androids dream or not. It explores the nature of reality, consciousness, and what it means to be human.',
      'The book inspired the movie Blade Runner, though there are some key differences in plot.',
    ],
  },
  {
    id: 'm3',
    role: 'user',
    time: '02:22 AM',
    text: 'let’s say it does - what happens then?',
  },
  {
    id: 'm4',
    role: 'assistant',
    time: '02:22 AM',
    image: '/assets/museum.jpg',
    text: 'An angular silver museum beneath a pale blue sky.',
    alternatives: [
      'A dream could give the android a memory of a place it has never visited.',
      'It might wake with a question about where the image came from.',
      'The sheep could represent its wish to care for another living thing.',
      'Two androids might remember the same dream differently.',
      'A dream might change how it understands its own choices.',
      'It could try to draw the landscape before the details fade.',
      'The open question is what this private experience would mean to the dreamer.',
    ].map((text) => ({ text })),
  },
];

function group(titles: string[], period: Period): Chat[] {
  return titles.map((title, index) => {
    const id = `${period}-${index + 1}`;
    const messages: Message[] =
      id === initialChatId
        ? opening
        : [
            { id: `${id}-1`, role: 'user', time: '09:15 AM', text: title },
            {
              id: `${id}-2`,
              role: 'assistant',
              time: '09:15 AM',
              text: 'What would you like to explore about this topic?',
            },
          ];
    return { id, title, period, messages };
  });
}

export const initialChats: Chat[] = [
  ...group(today, 'today'),
  ...group(archive, 'previous'),
];
