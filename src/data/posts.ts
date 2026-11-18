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
    slug: 'blog-wscube-full-stack-engineering',
    title: 'My Roadmap to Full-Stack AI Engineering (WsCUBE TECH) — Shubhangi Raj',
    description:
      'Notes from completing the Roadmap to Full Stack Engineering masterclass by WsCUBE TECH in June 2026.',
    ogTitle: 'My Roadmap to Full-Stack AI Engineering (WsCUBE TECH)',
    ogDescription:
      'What I learned about connecting frontend interfaces, backend APIs, and AI features in one full-stack workflow.',
    ogImage: null,
    twitterCard: 'summary_large_image',
    publishedTime: '2026-06-20T10:00:00Z',
    jsonLd: {
      headline: 'My Roadmap to Full-Stack AI Engineering (WsCUBE TECH)',
      datePublished: '2026-06-20T10:00:00Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: null,
      keywords: 'Full-Stack, AI Engineering, WsCUBE TECH, Certificate',
    },
    titleHtml: 'My Roadmap to Full-Stack AI Engineering (WsCUBE TECH)',
    descHtml:
      'Key takeaways from completing the WsCUBE TECH masterclass on building AI-integrated full-stack applications.',
    metaHtml: '<span>Certificate</span>',
    authorMetaHtml: '<time datetime="2026-06-20">June 2026</time> · 2 min read',
    kicker: ['Certificate'],
    dateTime: '2026-06-20',
    dateLabel: 'June 2026',
    readingTime: '2 min read',
    hero: null,
    tags: ['Full-Stack', 'AI', 'WsCUBE TECH', 'Certificate'],
  },
  {
    slug: 'blog-be10x-ai-tools-workshop',
    title: 'What I Learned at the Be10x AI Tools Workshop — Shubhangi Raj',
    description:
      'Reflections and practical takeaways from the Be10x AI Tools and ChatGPT Workshop completed in May 2026.',
    ogTitle: 'What I Learned at the Be10x AI Tools Workshop',
    ogDescription:
      'Using AI tools for presentations, data analysis, coding, and debugging workflows as a student developer.',
    ogImage: null,
    twitterCard: 'summary_large_image',
    publishedTime: '2026-05-15T10:00:00Z',
    jsonLd: {
      headline: 'What I Learned at the Be10x AI Tools Workshop',
      datePublished: '2026-05-15T10:00:00Z',
      authorName: 'Shubhangi Raj',
      authorUrl: 'https://github.com/HackerXTEch',
      image: null,
      keywords: 'AI Tools, ChatGPT, Be10x, Certificate',
    },
    titleHtml: 'What I Learned at the Be10x AI Tools Workshop',
    descHtml:
      'Simple, practical ways I started using AI tools for presentations, data analysis, coding, and debugging.',
    metaHtml: '<span>Certificate</span>',
    authorMetaHtml: '<time datetime="2026-05-15">May 2026</time> · 2 min read',
    kicker: ['Certificate'],
    dateTime: '2026-05-15',
    dateLabel: 'May 2026',
    readingTime: '2 min read',
    hero: null,
    tags: ['AI Tools', 'Productivity', 'Be10x', 'Certificate'],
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
] as const satisfies readonly BlogPost[];
