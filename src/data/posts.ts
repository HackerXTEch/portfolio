/**
 * Typed manifest for Shubhangi Raj's blog posts.
 *
 * The post bodies live beside this manifest in `src/content/blog/<slug>.html`
 * and are rendered by `src/pages/[post].astro` (flat `/blog-<slug>` routes).
 * Listings in `src/pages/blog.astro`, `src/components/home/BlogTeaser.astro`,
 * and `src/pages/rss.xml.ts` all read from this single source of truth.
 */

export interface BlogPostJsonLd {
  headline: string;
  datePublished: string;
  authorName: string;
  authorUrl: string;
  image: string | null;
  keywords: string | null;
}

export interface BlogPostHero {
  src: string;
  alt: string;
  width: number | null;
  height: number | null;
  loading: string | null;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  twitterCard: string | null;
  publishedTime: string | null;
  jsonLd: BlogPostJsonLd | null;
  titleHtml: string;
  descHtml: string;
  metaHtml: string | null;
  authorMetaHtml: string;
  kicker: readonly string[];
  dateTime: string | null;
  dateLabel: string;
  readingTime: string;
  hero: BlogPostHero | null;
  tags: readonly string[];
}

export const posts = [
  {
    slug: 'blog-devfest-ranchi-2026',
    title: 'My Weekend at DevFest Ranchi 2026 (GDG Ranchi) — Shubhangi Raj',
    description:
      'Attending Google Developer Group Ranchi DevFest 2026 at Radisson Blu — talks on production AI agents, context engineering, Flutter on-device AI, ADK/A2A, and meeting the Ranchi developer community.',
    ogTitle: 'My Weekend at DevFest Ranchi 2026 (GDG Ranchi)',
    ogDescription:
      'Deep technical sessions, hands-on object detection & AI agent talks, and great community conversations at Radisson Blu, Ranchi.',
    ogImage: '/assets/linkedin/devfest-recap-1.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2026-11-01T19:47:31Z',
    jsonLd: {
      headline: 'My Weekend at DevFest Ranchi 2026 (GDG Ranchi)',
      datePublished: '2026-11-01T19:47:31Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/devfest-recap-1.jpg',
      keywords: 'GDG Ranchi, DevFest 2026, Google Developers, AI Agents, Flutter',
    },
    titleHtml: 'My Weekend at DevFest Ranchi 2026 (GDG Ranchi)',
    descHtml:
      'A full day of talks on AI agents, context engineering, object detection, Flutter on-device AI, and meeting builders from across Jharkhand.',
    metaHtml: '<span>GDG Event</span>',
    authorMetaHtml: '<time datetime="2026-11-01">1 November 2026</time> · 3 min read',
    kicker: ['GDG Event'],
    dateTime: '2026-11-01',
    dateLabel: '1 November 2026',
    readingTime: '3 min read',
    hero: {
      src: '/assets/linkedin/devfest-recap-1.jpg',
      alt: 'DevFest Ranchi 2026 recap cover photo',
      width: 929,
      height: 1651,
      loading: 'lazy',
    },
    tags: ['GDG Ranchi', 'DevFest 2026', 'AI Agents', 'Community'],
  },
  {
    slug: 'blog-bit-mesra-convocation',
    title: 'Convocation Day: Officially a BCA Graduate from BIT Mesra — Shubhangi Raj',
    description:
      'Receiving my Bachelor of Computer Applications (BCA) degree at the XXXVI Convocation of Birla Institute of Technology, Mesra.',
    ogTitle: 'Convocation Day: Officially a BCA Graduate from BIT Mesra',
    ogDescription:
      'Receiving my BCA degree at the XXXVI Convocation of BIT Mesra — reflecting on three years of learning, patience, and gratitude.',
    ogImage: '/assets/linkedin/convocation-1.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2026-10-21T18:02:58Z',
    jsonLd: {
      headline: 'Convocation Day: Officially a BCA Graduate from BIT Mesra',
      datePublished: '2026-10-21T18:02:58Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/convocation-1.jpg',
      keywords: 'BIT Mesra, BCA, XXXVI Convocation, Graduation',
    },
    titleHtml: 'Convocation Day: Officially a BCA Graduate from BIT Mesra',
    descHtml:
      'Receiving my BCA degree at the XXXVI Convocation — grateful to my family, mentors, and faculty for three unforgettable years.',
    metaHtml: '<span>Milestone</span>',
    authorMetaHtml: '<time datetime="2026-10-21">21 October 2026</time> · 2 min read',
    kicker: ['Milestone'],
    dateTime: '2026-10-21',
    dateLabel: '21 October 2026',
    readingTime: '2 min read',
    hero: {
      src: '/assets/linkedin/convocation-1.jpg',
      alt: 'Shubhangi Raj at BIT Mesra XXXVI Convocation Day',
      width: 929,
      height: 617,
      loading: 'lazy',
    },
    tags: ['BIT Mesra', 'BCA', 'Convocation', 'Milestone'],
  },
  {
    slug: 'blog-building-edupulse',
    title: 'Building EduPulse: My First End-to-End ML + RAG Project — Shubhangi Raj',
    description:
      'How I built EduPulse using Python, FastAPI, Streamlit, XGBoost, LightGBM, LangChain, ChromaDB, and Groq API — written in simple student words.',
    ogTitle: 'Building EduPulse: My First End-to-End ML + RAG Project',
    ogDescription:
      'From 50K+ student records and 98.7% F1-score to a FastAPI backend, ChromaDB RAG mentor, and Streamlit dashboard.',
    ogImage: null,
    twitterCard: 'summary_large_image',
    publishedTime: '2026-10-08T10:00:00Z',
    jsonLd: {
      headline: 'Building EduPulse: My First End-to-End ML + RAG Project',
      datePublished: '2026-10-08T10:00:00Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: null,
      keywords: 'Python, FastAPI, Streamlit, RAG, Machine Learning, EduPulse',
    },
    titleHtml: 'Building EduPulse: My First End-to-End ML + RAG Project',
    descHtml:
      'What I learned turning a student dropout prediction model into a complete FastAPI, RAG, and Streamlit application.',
    metaHtml: '<span>Project Story</span>',
    authorMetaHtml: '<time datetime="2026-10-08">8 October 2026</time> · 3 min read',
    kicker: ['Project Story'],
    dateTime: '2026-10-08',
    dateLabel: '8 October 2026',
    readingTime: '3 min read',
    hero: null,
    tags: ['Python', 'FastAPI', 'RAG', 'EduPulse'],
  },
  {
    slug: 'blog-inventory-app-claude-opus',
    title: 'Weekend Build: Full-Stack Inventory App with Claude Opus — Shubhangi Raj',
    description:
      'Building a 9-table Express + PostgreSQL 16 inventory management app over a weekend with Claude Opus as a pair programmer — including concurrency testing and zero overselling.',
    ogTitle: 'Weekend Build: Full-Stack Inventory App with Claude Opus',
    ogDescription:
      '9 PostgreSQL 16 tables, JWT auth, 5 concurrent orders tested with zero overselling, and why AI works best as a collaborator.',
    ogImage: '/assets/linkedin/claude-opus-app.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2026-10-01T03:00:27Z',
    jsonLd: {
      headline: 'Weekend Build: Full-Stack Inventory App with Claude Opus',
      datePublished: '2026-10-01T03:00:27Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/claude-opus-app.jpg',
      keywords: 'Full-Stack, PostgreSQL, Express, Claude Opus, Concurrency',
    },
    titleHtml: 'Weekend Build: Full-Stack Inventory App with Claude Opus',
    descHtml:
      'Spent the weekend building a 9-table Express + PostgreSQL 16 inventory app with Claude Opus as my pair programmer — and testing 5 concurrent orders with zero overselling.',
    metaHtml: '<span>Build in Public</span>',
    authorMetaHtml: '<time datetime="2026-10-01">1 October 2026</time> · 3 min read',
    kicker: ['Build in Public'],
    dateTime: '2026-10-01',
    dateLabel: '1 October 2026',
    readingTime: '3 min read',
    hero: {
      src: '/assets/linkedin/claude-opus-app.jpg',
      alt: 'Screenshot from LinkedIn post about building a full-stack inventory management app with Claude Opus',
      width: 800,
      height: 500,
      loading: 'lazy',
    },
    tags: ['Full-Stack', 'PostgreSQL', 'Claude AI', 'Build in Public'],
  },
  {
    slug: 'blog-google-crash-course-python',
    title: 'Google Crash Course on Python (Coursera) — Shubhangi Raj',
    description:
      'Completing Google’s Crash Course on Python via Coursera (Credential ID: IRPNIAQYVY0W) to strengthen backend, data, and AI fundamentals.',
    ogTitle: 'Google Crash Course on Python (Coursera)',
    ogDescription:
      'Strengthening Python fundamentals for Django, FastAPI, data workflows, and AI apps — credential IRPNIAQYVY0W.',
    ogImage: '/assets/linkedin/cert-google-py.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2026-07-13T18:31:58Z',
    jsonLd: {
      headline: 'Google Crash Course on Python (Coursera)',
      datePublished: '2026-07-13T18:31:58Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/cert-google-py.jpg',
      keywords: 'Python, Google, Coursera, Certificate',
    },
    titleHtml: 'Google Crash Course on Python (Coursera)',
    descHtml:
      'Building rock-solid Python fundamentals for backend logic, data workflows, and AI applications (ID: <code>IRPNIAQYVY0W</code>).',
    metaHtml: '<span>Certificate</span>',
    authorMetaHtml: '<time datetime="2026-07-13">13 July 2026</time> · 2 min read',
    kicker: ['Certificate'],
    dateTime: '2026-07-13',
    dateLabel: '13 July 2026',
    readingTime: '2 min read',
    hero: {
      src: '/assets/linkedin/cert-google-py.jpg',
      alt: 'Google Crash Course on Python certificate',
      width: 480,
      height: 370,
      loading: 'lazy',
    },
    tags: ['Python', 'Google', 'Coursera', 'Certificate'],
  },
  {
    slug: 'blog-wscube-full-stack-engineering',
    title: 'Roadmap to Full Stack AI Engineering (WsCube Tech) — Shubhangi Raj',
    description:
      'Notes from completing the Roadmap to Full Stack AI Engineering masterclass by WsCube Tech (ID: KV1VEWS2026M5465662377).',
    ogTitle: 'Roadmap to Full Stack AI Engineering (WsCube Tech)',
    ogDescription:
      'Connecting LLMs, APIs, and agentic workflows into full-stack products — verified certificate KV1VEWS2026M5465662377.',
    ogImage: '/assets/linkedin/cert-wscube.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2026-07-07T17:26:53Z',
    jsonLd: {
      headline: 'Roadmap to Full Stack AI Engineering (WsCube Tech)',
      datePublished: '2026-07-07T17:26:53Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/cert-wscube.jpg',
      keywords: 'Full-Stack, AI Engineering, WsCube Tech, Certificate',
    },
    titleHtml: 'Roadmap to Full Stack AI Engineering (WsCube Tech)',
    descHtml:
      'Key takeaways from the WsCube Tech masterclass on connecting frontend, backend, and AI layers in real products.',
    metaHtml: '<span>Certificate</span>',
    authorMetaHtml: '<time datetime="2026-07-07">7 July 2026</time> · 2 min read',
    kicker: ['Certificate'],
    dateTime: '2026-07-07',
    dateLabel: '7 July 2026',
    readingTime: '2 min read',
    hero: {
      src: '/assets/linkedin/cert-wscube.jpg',
      alt: 'WsCube Tech Roadmap to Full Stack AI Engineering certificate',
      width: 480,
      height: 339,
      loading: 'lazy',
    },
    tags: ['Full-Stack', 'AI', 'WsCube Tech', 'Certificate'],
  },
  {
    slug: 'blog-outskill-genai-mastermind',
    title: 'Generative AI Mastermind (Outskill) — Shubhangi Raj',
    description:
      'Hands-on takeaways from completing the Generative AI Mastermind program by Outskill — AI Agents, Custom GPTs, and practical automations.',
    ogTitle: 'Generative AI Mastermind (Outskill)',
    ogDescription:
      'From AI Agents to Custom GPTs to hands-on automations — practical learning from Outskill.',
    ogImage: '/assets/linkedin/cert-outskill.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2026-06-24T21:18:32Z',
    jsonLd: {
      headline: 'Generative AI Mastermind (Outskill)',
      datePublished: '2026-06-24T21:18:32Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/cert-outskill.jpg',
      keywords: 'Generative AI, Outskill, AI Agents, Custom GPTs, Certificate',
    },
    titleHtml: 'Generative AI Mastermind (Outskill)',
    descHtml:
      'Hands-on exploration of AI Agents, Custom GPTs, and practical automations you can use right away.',
    metaHtml: '<span>Certificate</span>',
    authorMetaHtml: '<time datetime="2026-06-24">24 June 2026</time> · 2 min read',
    kicker: ['Certificate'],
    dateTime: '2026-06-24',
    dateLabel: '24 June 2026',
    readingTime: '2 min read',
    hero: {
      src: '/assets/linkedin/cert-outskill.jpg',
      alt: 'Outskill Generative AI Mastermind certificate',
      width: 480,
      height: 299,
      loading: 'lazy',
    },
    tags: ['GenAI', 'AI Agents', 'Outskill', 'Certificate'],
  },
  {
    slug: 'blog-be10x-ai-tools-workshop',
    title: 'What I Learned at the Be10x AI Tools Workshop — Shubhangi Raj',
    description:
      'Prompt engineering, workflow automation, rapid execution, and AI-assisted coding from the Be10x AI Tools Workshop.',
    ogTitle: 'What I Learned at the Be10x AI Tools Workshop',
    ogDescription:
      'Using AI tools as a force multiplier for prompting, automation, coding, and debugging.',
    ogImage: '/assets/linkedin/cert-be10x.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2026-05-24T22:07:23Z',
    jsonLd: {
      headline: 'What I Learned at the Be10x AI Tools Workshop',
      datePublished: '2026-05-24T22:07:23Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/cert-be10x.jpg',
      keywords: 'AI Tools, ChatGPT, Be10x, Certificate',
    },
    titleHtml: 'What I Learned at the Be10x AI Tools Workshop',
    descHtml:
      'Prompt engineering, workflow automation, and AI-assisted coding — verified certificate included.',
    metaHtml: '<span>Certificate</span>',
    authorMetaHtml: '<time datetime="2026-05-24">24 May 2026</time> · 2 min read',
    kicker: ['Certificate'],
    dateTime: '2026-05-24',
    dateLabel: '24 May 2026',
    readingTime: '2 min read',
    hero: {
      src: '/assets/linkedin/cert-be10x.jpg',
      alt: 'Be10x AI Tools Workshop certificate',
      width: 480,
      height: 320,
      loading: 'lazy',
    },
    tags: ['AI Tools', 'Productivity', 'Be10x', 'Certificate'],
  },
  {
    slug: 'blog-jobaaj-data-analytics',
    title: 'Data Analytics Workshop (Jobaaj Learnings) — Shubhangi Raj',
    description:
      'What I learned from the Data Analytics Workshop by Jobaaj Learnings — data cleaning, EDA, visualization, statistical thinking, and insight communication.',
    ogTitle: 'Data Analytics Workshop (Jobaaj Learnings)',
    ogDescription:
      'Turning raw, messy data into clear insights through EDA, visualization, and statistical thinking.',
    ogImage: '/assets/linkedin/cert-jobaaj-da.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2026-05-24T12:19:25Z',
    jsonLd: {
      headline: 'Data Analytics Workshop (Jobaaj Learnings)',
      datePublished: '2026-05-24T12:19:25Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/cert-jobaaj-da.jpg',
      keywords: 'Data Analytics, EDA, Visualization, Jobaaj Learnings, Certificate',
    },
    titleHtml: 'Data Analytics Workshop (Jobaaj Learnings)',
    descHtml:
      'Data collection, cleaning, EDA, visualization, and communicating insights clearly to any team.',
    metaHtml: '<span>Certificate</span>',
    authorMetaHtml: '<time datetime="2026-05-24">24 May 2026</time> · 2 min read',
    kicker: ['Certificate'],
    dateTime: '2026-05-24',
    dateLabel: '24 May 2026',
    readingTime: '2 min read',
    hero: {
      src: '/assets/linkedin/cert-jobaaj-da.jpg',
      alt: 'Jobaaj Learnings Data Analytics Workshop certificate',
      width: 480,
      height: 342,
      loading: 'lazy',
    },
    tags: ['Data Analytics', 'EDA', 'Jobaaj', 'Certificate'],
  },
  {
    slug: 'blog-asoobi-internship',
    title: 'My Internship at ASOOBI Pvt Ltd: Building Fast, Clean UIs — Shubhangi Raj',
    description:
      'Lessons from working as a Web Developer Intern at ASOOBI Pvt Ltd — performance optimization, Tailwind UI revamp, and reusable React components.',
    ogTitle: 'My Internship at ASOOBI Pvt Ltd: Building Fast, Clean UIs',
    ogDescription:
      'How client-side caching, lazy loading, Tailwind CSS, and reusable components made real-world pages faster and cleaner.',
    ogImage: null,
    twitterCard: 'summary_large_image',
    publishedTime: '2026-04-15T10:00:00Z',
    jsonLd: {
      headline: 'My Internship at ASOOBI Pvt Ltd: Building Fast, Clean UIs',
      datePublished: '2026-04-15T10:00:00Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: null,
      keywords: 'Internship, React, Tailwind CSS, ASOOBI Pvt Ltd',
    },
    titleHtml: 'My Internship at ASOOBI Pvt Ltd: Building Fast, Clean UIs',
    descHtml:
      'Moving from college projects to real user-facing work: 40% faster load speed, cleaner Tailwind UIs, and fewer bugs.',
    metaHtml: '<span>Experience</span>',
    authorMetaHtml: '<time datetime="2026-04-15">April 2026</time> · 2 min read',
    kicker: ['Experience'],
    dateTime: '2026-04-15',
    dateLabel: 'April 2026',
    readingTime: '2 min read',
    hero: null,
    tags: ['Internship', 'React', 'Tailwind CSS', 'ASOOBI'],
  },
  {
    slug: 'blog-jobaaj-product-management',
    title: 'Product Management Workshop (Jobaaj Learnings) — Shubhangi Raj',
    description:
      'What I learned from the Product Management Workshop by Jobaaj Learnings — product life cycles, discovery, PRDs, Agile, and GTM strategy.',
    ogTitle: 'Product Management Workshop (Jobaaj Learnings)',
    ogDescription:
      'Product life cycles, discovery, PRDs, Agile, and Go-To-Market strategy — verified certificate included.',
    ogImage: '/assets/linkedin/cert-jobaaj-pm.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2026-04-01T05:28:21Z',
    jsonLd: {
      headline: 'Product Management Workshop (Jobaaj Learnings)',
      datePublished: '2026-04-01T05:28:21Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/cert-jobaaj-pm.jpg',
      keywords: 'Product Management, Agile, PRD, Jobaaj Learnings, Certificate',
    },
    titleHtml: 'Product Management Workshop (Jobaaj Learnings)',
    descHtml:
      'Learning the "why" behind features — product life cycles, discovery, PRDs, Agile, and GTM strategy (ID: <code>A6TIQ104453</code>).',
    metaHtml: '<span>Certificate</span>',
    authorMetaHtml: '<time datetime="2026-04-01">1 April 2026</time> · 2 min read',
    kicker: ['Certificate'],
    dateTime: '2026-04-01',
    dateLabel: '1 April 2026',
    readingTime: '2 min read',
    hero: {
      src: '/assets/linkedin/cert-jobaaj-pm.jpg',
      alt: 'Jobaaj Learnings Product Management Workshop certificate',
      width: 480,
      height: 342,
      loading: 'lazy',
    },
    tags: ['Product Management', 'Agile', 'Jobaaj', 'Certificate'],
  },
  {
    slug: 'blog-zaptriq-digital-marketing',
    title: '3-Day Digital Marketing Workshop (Zaptriq AI Academy) — Shubhangi Raj',
    description:
      'Takeaways from the 3-Day Digital Marketing Workshop by Zaptriq AI Academy — AI marketing tools, social media growth, and automation.',
    ogTitle: '3-Day Digital Marketing Workshop (Zaptriq AI Academy)',
    ogDescription:
      'Digital marketing basics, AI-powered tools, social media optimization, and business automation.',
    ogImage: '/assets/linkedin/cert-zaptriq.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2026-03-18T03:53:03Z',
    jsonLd: {
      headline: '3-Day Digital Marketing Workshop (Zaptriq AI Academy)',
      datePublished: '2026-03-18T03:53:03Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/cert-zaptriq.jpg',
      keywords: 'Digital Marketing, AI Tools, Automation, Zaptriq AI Academy, Certificate',
    },
    titleHtml: '3-Day Digital Marketing Workshop (Zaptriq AI Academy)',
    descHtml:
      'Exploring modern marketing strategies, AI tools, social media optimization, and business automation.',
    metaHtml: '<span>Certificate</span>',
    authorMetaHtml: '<time datetime="2026-03-18">18 March 2026</time> · 2 min read',
    kicker: ['Certificate'],
    dateTime: '2026-03-18',
    dateLabel: '18 March 2026',
    readingTime: '2 min read',
    hero: {
      src: '/assets/linkedin/cert-zaptriq.jpg',
      alt: 'Zaptriq AI Academy 3-Day Digital Marketing Workshop certificate',
      width: 480,
      height: 596,
      loading: 'lazy',
    },
    tags: ['Digital Marketing', 'AI', 'Zaptriq', 'Certificate'],
  },
  {
    slug: 'blog-officemaster-power-bi',
    title: 'Power BI Workshop (Office Master) — Shubhangi Raj',
    description:
      'Hands-on notes from the Office Master Power BI workshop — interactive dashboards, DAX functions, and data modeling.',
    ogTitle: 'Power BI Workshop (Office Master)',
    ogDescription:
      'Interactive dashboards, DAX functions, data modeling, and turning raw data into visual stories.',
    ogImage: '/assets/linkedin/cert-powerbi.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2025-11-26T17:09:50Z',
    jsonLd: {
      headline: 'Power BI Workshop (Office Master)',
      datePublished: '2025-11-26T17:09:50Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/cert-powerbi.jpg',
      keywords: 'Power BI, DAX, Data Visualization, Office Master, Certificate',
    },
    titleHtml: 'Power BI Workshop (Office Master)',
    descHtml:
      'Hands-on practice building interactive dashboards, DAX functions, and data models in under 30 minutes.',
    metaHtml: '<span>Certificate</span>',
    authorMetaHtml: '<time datetime="2025-11-26">26 November 2025</time> · 2 min read',
    kicker: ['Certificate'],
    dateTime: '2025-11-26',
    dateLabel: '26 November 2025',
    readingTime: '2 min read',
    hero: {
      src: '/assets/linkedin/cert-powerbi.jpg',
      alt: 'Office Master Power BI Workshop certificate',
      width: 480,
      height: 320,
      loading: 'lazy',
    },
    tags: ['Power BI', 'Data Viz', 'Office Master', 'Certificate'],
  },
  {
    slug: 'blog-100-days-python-day-45',
    title: 'Python Journey: Day 45 of #100DaysOfCode — Shubhangi Raj',
    description:
      'Halfway reflections from Day 45 of learning Python in public — virtual environments, __main__, matplotlib, BeautifulSoup, and mini-projects.',
    ogTitle: 'Python Journey: Day 45 of #100DaysOfCode',
    ogDescription:
      'Virtual environments, __main__, matplotlib charts, automation scripts, and my first web scraper.',
    ogImage: '/assets/linkedin/python-day45.jpg',
    twitterCard: 'summary_large_image',
    publishedTime: '2025-04-25T08:15:18Z',
    jsonLd: {
      headline: 'Python Journey: Day 45 of #100DaysOfCode',
      datePublished: '2025-04-25T08:15:18Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: '/assets/linkedin/python-day45.jpg',
      keywords: 'Python, 100DaysOfCode, Learning in Public',
    },
    titleHtml: 'Python Journey: Day 45 of #100DaysOfCode',
    descHtml:
      'Checking in after 45 days of Python — virtual environments, automation scripts, mini-projects, and web scraping.',
    metaHtml: '<span>Learning Log</span>',
    authorMetaHtml: '<time datetime="2025-04-25">25 April 2025</time> · 2 min read',
    kicker: ['Learning Log'],
    dateTime: '2025-04-25',
    dateLabel: '25 April 2025',
    readingTime: '2 min read',
    hero: {
      src: '/assets/linkedin/python-day45.jpg',
      alt: 'Python Day 45 of 100DaysOfCode post image',
      width: 480,
      height: 300,
      loading: 'lazy',
    },
    tags: ['Python', '100DaysOfCode', 'Learning'],
  },
] as const satisfies readonly BlogPost[];
