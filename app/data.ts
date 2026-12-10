// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Twinkle Rana',
  firstName: 'Twinkle',
  location: 'India',
  timezone: 'Asia/Kolkata',
  email: 'startwinklerana@gmail.com',
  photo: '/Twinkle.jpg',
  resume:
    'https://drive.google.com/file/d/1gZfjVoS3VA3vDQrRaVHSrUczjl0Uf4ep/view?usp=drive_link',
  status: 'Building PRINTNOAH',
  intro:
    'Founder, engineer and designer. I turn ideas into products people actually use and businesses that actually make money.',
  bio: [
    "I'm a CS undergrad who's always been more interested in why something gets built than how. I've built full-stack apps and written production code, but the problems I enjoy most sit where technology meets a business decision. I started PRINTNOAH from scratch: I figured out what people were searching for, built the store, kept fixing what wasn't converting, and grew it to 5,000+ printables sold without spending a rupee on ads. It taught me more about product thinking than any course. I follow what's being shipped in the product world out of pure curiosity, and I use AI tools every day because they make me faster, from building with the Claude API to cutting repetitive work with LLMs. Now I'm looking for work at the intersection of technology and business, where understanding both sides actually matters.",
  ],
};

// Photos for the scrollable strip in "about me". Put the files in public/photos/ and list them here.
export const photos = [
  { src: '/Twinkle.jpg', caption: 'me, somewhere between ideas' },
  // { src: '/photos/mountains-1.jpg', caption: 'somewhere in the hills' },
];

export const socials = [
  { name: 'GitHub', href: 'https://github.com/Twink26', handle: '@Twink26' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/twinkle-rana/', handle: 'in/twinkle-rana' },
  { name: 'X / Twitter', href: 'https://x.com/twrana26', handle: '@twrana26' },
  {
    name: 'Medium',
    href: 'https://medium.com/@startwinklerana',
    handle: '@startwinklerana',
  },
];

export const roles = ['Founder', 'Full-stack Engineer', 'Product Designer', 'Writer', 'Builder'];

// Companies / ventures you run or have started
export const ventures = [
  {
    name: 'PRINTNOAH',
    role: 'Founder',
    since: '2025',
    status: 'Active',
    description:
      "A small printables business I started in my second year of college. I've sold 5,000+ printable items and handled product, branding, operations and growth myself. Working directly with customers taught me what people actually want. This is where my entrepreneurship story starts.",
    href: '',
  },
];

export const stats = [
  { value: '150+', label: 'Problems solved' },
  { value: '200+', label: 'Days shipping on GitHub' },
  { value: '3', label: 'Hackathons' },
  { value: '11k+', label: 'Views on a single post' },
];

export const stack = [
  'JavaScript / TypeScript', 'React', 'Next.js', 'Node.js & Express',
  'Python', 'C++', 'PostgreSQL', 'MongoDB',
  'Tailwind CSS', 'Docker', 'AWS', 'Git & GitHub',
  'OpenAI & Claude APIs', 'Figma',
];

export type WorkKind = 'Product' | 'Case Study' | 'Experiment';

export interface WorkItem {
  id: string;
  title: string;
  kind: WorkKind;
  year: string;
  summary: string;
  tags: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  readUrl?: string; // for case studies (Medium etc.)
}

export const work: WorkItem[] = [
  {
    id: 'sessio',
    title: 'Sessio',
    kind: 'Product',
    year: '2026',
    summary:
      'A VS Code extension that remembers what you were working on. It tracks edits, commits and terminal errors, then writes an AI summary so you pick up exactly where you left off.',
    tags: ['TypeScript', 'VS Code API', 'OpenAI'],
    image: '/projects/sessio.jpg',
    liveUrl: 'https://sessio-0js7.onrender.com/',
    githubUrl: 'https://github.com/Twink26/Sessio',
  },
  {
    id: 'api-tracker',
    title: 'API Behavior Tracker',
    kind: 'Product',
    year: '2026',
    summary:
      'Logs every API request and turns it into analytics: busiest endpoints, error rates and latency. Containerised and ready for Kubernetes on AWS.',
    tags: ['Python', 'Flask', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS'],
    image: '/projects/api-tracker.svg',
    githubUrl: 'https://github.com/Twink26/API-behavior-tracker',
  },
  {
    id: 'cal-clone',
    title: 'Cal.com Clone',
    kind: 'Product',
    year: '2025',
    summary: 'A full-stack scheduling platform modelled on Cal.com, with booking flows, availability and a Postgres backend.',
    tags: ['Next.js', 'Express', 'PostgreSQL', 'Prisma'],
    image: '/Cal-clone.png',
    liveUrl: 'https://cal-clone-rose.vercel.app/',
    githubUrl: 'https://github.com/Twink26/Cal-clone',
  },
  {
    id: 'monster',
    title: 'Monster Energy concept',
    kind: 'Experiment',
    year: '2025',
    summary: 'An immersive brand website concept with 3D and scroll-driven motion.',
    tags: ['Three.js', 'GSAP', 'Next.js'],
    image: '/monster.png',
    liveUrl: 'https://monsterenergy-opal.vercel.app/',
    githubUrl: 'https://github.com/Twink26/Monster',
  },
  {
    id: 'voice-notes',
    title: 'WhatsApp Voice-Note Pipeline',
    kind: 'Product',
    year: '2026',
    summary:
      'Listens to WhatsApp groups, transcribes voice notes with Whisper, has Claude summarise them into action items, and logs every note as a row in Google Sheets.',
    tags: ['Node.js', 'Whisper', 'Claude API', 'Google Sheets'],
    image: '/projects/voice-notes.svg',
    githubUrl: 'https://github.com/Twink26/automating-whatsapp-transcription',
  },
  {
    id: 'pii-redaction',
    title: 'PII Redaction Tool',
    kind: 'Product',
    year: '2026',
    summary:
      'Finds names, companies, emails, phone and card numbers in Word documents and swaps them for realistic fake ones, keeping the formatting intact.',
    tags: ['Python', 'spaCy', 'Faker', 'python-docx'],
    image: '/projects/pii-redaction.svg',
    githubUrl: 'https://github.com/Twink26/PII-Redaction-Tool',
  },
  {
    id: 'jwt-lab',
    title: 'JWT Attack & Defense Lab',
    kind: 'Experiment',
    year: '2025',
    summary:
      'A hands-on security playground: break a deliberately weak JWT login (alg none, weak secrets, replay), then see the hardened version stop each attack.',
    tags: ['React', 'Vite', 'Express', 'Security'],
    image: '/projects/jwt-lab.jpg',
    liveUrl: 'https://jwt-attack-defense-lab.vercel.app',
    githubUrl: 'https://github.com/Twink26/JWT-Attack-Defense-Lab',
  },
  {
    id: 'clipzy',
    title: 'Clipzy',
    kind: 'Product',
    year: '2025',
    summary:
      'Turns long YouTube podcasts into short reels: it transcribes the episode, finds the moments worth sharing, and cuts them with captions.',
    tags: ['Python', 'FastAPI', 'NLP', 'Whisper'],
    image: '/projects/clipzy.svg',
    githubUrl: 'https://github.com/Twink26/Clipzy',
  },
  {
    id: 'calendar',
    title: 'Interactive Calendar',
    kind: 'Product',
    year: '2025',
    summary: 'A calendar component for adding, editing and deleting events, built to feel instant.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    image: '/interactive-calendar.png',
    liveUrl: 'https://interactive-calendar-component-alpha.vercel.app/',
    githubUrl: 'https://github.com/Twink26/Interactive-Calendar-component',
  },
  {
    id: 'spotify-mood',
    title: 'Mood Music',
    kind: 'Experiment',
    year: '2025',
    summary: 'Pick a mood and get a matching list of Spotify tracks, through Spotify OAuth and the Web API.',
    tags: ['Node.js', 'Express', 'Spotify API'],
    image: '/projects/spotify-mood.svg',
    githubUrl: 'https://github.com/Twink26/spotify-mood-music',
  },
];

export const journey = [
  {
    period: 'Nov 2026 — Now',
    title: 'Product Intern',
    org: 'Lumenci',
    note: 'Working on iLumos, an AI patent-analytics platform. I evaluate LLM pipeline outputs against expert reports, benchmark Auto vs. Manual runs on accuracy, speed and cost, and turn the gaps into tickets for the team.',
  },
  {
    period: 'Aug 2026 — Now',
    title: 'Program Intern',
    org: 'Newton School of Technology',
    note: 'Built a Student Performance Dashboard on 84.5K+ records (Sheets → Apps Script → JSON API → UI). I analyze student data to flag at-risk students, and I automated reporting that the team used to do by hand.',
  },
  {
    period: 'Feb — Aug 2026',
    title: 'Technical Interviewer Intern',
    org: 'Newton School of Technology',
    note: 'Interviewed 500+ candidates on DSA, core CS and coding.',
  },
  {
    period: '2025 — Now',
    title: 'Founder',
    org: 'PRINTNOAH',
    note: 'Building a business from zero: product, brand, customers.',
  },
  {
    period: '2025 — Now',
    title: 'Full-stack Developer',
    org: 'Independent',
    note: 'Turning business requirements into conversion-focused products for clients.',
  },
  {
    period: 'Sep — Oct 2024',
    title: 'UI/UX Designer',
    org: 'Stepnex',
    note: 'Ran the full design process from research and personas to high-fidelity prototypes, and built the design system.',
  },
];

/** Long-form writing (Medium). The first entries with the same `series` are shown together as a featured series. */
export interface Article {
  id: string;
  title: string;
  dek: string; // one-line teaser
  date: string;
  readMins: number;
  href: string;
  image: string;
  topic: string;
  series?: { name: string; part: number };
  fit?: 'cover' | 'contain'; // contain for wide images that shouldn't be cropped
  note?: string; // e.g. a stat
}

export const mediumProfile = 'https://medium.com/@startwinklerana';

export const articles: Article[] = [
  {
    id: 'starbucks-1',
    title: "Here's where I'd actually start",
    dek: 'Skipping the press-release version of AI to find the hard problem underneath: AI that works inside a real, busy store.',
    date: 'Jul 2026',
    readMins: 7,
    href: 'https://medium.com/@startwinklerana/if-i-were-building-ai-at-starbucks-heres-where-i-d-actually-start-b06cf665df7e',
    image: '/writing/starbucks-1.jpg',
    topic: 'Product · AI',
    series: { name: 'If I Were Building AI at Starbucks', part: 1 },
  },
  {
    id: 'starbucks-2',
    title: 'How do you actually know if any of this worked?',
    dek: 'Proving the AI moved the number, and not the new menu, the weather or a marketing push that landed the same week.',
    date: 'Aug 2026',
    readMins: 10,
    href: 'https://medium.com/@startwinklerana/if-i-were-building-ai-at-starbucks-part-2-how-do-you-actually-know-if-any-of-this-worked-b95ba22fb62d',
    image: '/writing/starbucks-2.jpg',
    topic: 'Product · Metrics',
    series: { name: 'If I Were Building AI at Starbucks', part: 2 },
  },
  {
    id: 'rag-vs-finetuning',
    title: 'RAG vs Fine-Tuning: How to Actually Choose',
    dek: 'Knowledge or behaviour? Once you frame it that way, the choice becomes almost obvious.',
    date: 'Jun 2026',
    readMins: 3,
    href: 'https://medium.com/@startwinklerana/rag-vs-fine-tuning-how-to-actually-choose-666f8d298837',
    image: '/writing/rag-vs-finetuning.jpg',
    fit: 'contain',
    topic: 'AI · Engineering',
  },
  {
    id: 'save-revisit',
    title: 'Why Users Save Content but Never Revisit It',
    dek: 'A teardown of the gap between saving something and ever opening it again, and how platforms could close it.',
    date: 'Apr 2026',
    readMins: 10,
    href: 'https://medium.com/@startwinklerana/why-users-save-content-but-never-revisit-it-and-how-platforms-can-fix-it-47e0de3caf45',
    image: '/writing/save-revisit.jpg',
    topic: 'Case study · UX',
    note: '300+ reads',
  },
  {
    id: 'too-many-paths',
    title: "I'm not confused, I just have too many paths in front of me",
    dek: 'On being good at many things, and what it feels like to have to choose.',
    date: 'Jan 2026',
    readMins: 2,
    href: 'https://medium.com/@startwinklerana/im-not-confused-i-just-have-too-many-paths-in-front-of-me-e6dae199b210',
    image: '/writing/too-many-paths.jpg',
    topic: 'Personal',
  },
];

export const posts = [
  {
    platform: 'LinkedIn',
    title: 'How I made my first money',
    insight: 'Starting a side hustle, and what it taught me about selling.',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7376318448194289664/',
    metric: '5.2k+ views',
  },
  {
    platform: 'X',
    title: '50 LeetCode problems, in public',
    insight: 'A progress post that took off.',
    href: 'https://x.com/twrana26/status/1953120378106331525?s=20',
    metric: '11k+ views · 280+ likes',
  },
];

export const platforms = [
  { name: 'LeetCode', value: '120+ solved', href: 'https://leetcode.com/u/TwinkleRana/' },
  { name: 'CodeChef', value: '1300+ rating', href: 'https://www.codechef.com/users/twinkle_rana' },
  { name: 'Codeforces', value: 'Profile', href: 'https://codeforces.com/profile/tuviankal' },
  { name: 'Codolio', value: 'All stats', href: 'https://codolio.com/profile/Twinkle26' },
];

// Life list: flip `done` to true when you tick one off.
export const dreams = [
  { label: 'Start my own business', done: true },
  { label: 'Buy a guitar', done: false },
  { label: 'Travel to the mountains', done: false },
];
