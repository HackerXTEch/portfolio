/**
 * Structured data for Shubhangi Raj's projects and their dedicated detail pages.
 *
 * Every metric, endpoint, feature, screenshot, and setup command is sourced
 * strictly from Shubhangi Raj's resume and the corresponding HackerXTEch GitHub
 * repositories (`EduPulse`, `UrbanFit-Ecommerce`, `UrbanBrew-coffeeapp`).
 */

export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface ProjectEndpoint {
  method: string;
  path: string;
  description: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectDetail {
  slug: string;
  /** Route path without leading/trailing slash ambiguity, e.g. `/project-edupulse`. */
  path: string;
  name: string;
  subtitle: string;
  shortDesc: string;
  overview: string[];
  bannerSrc?: string;
  bannerAlt?: string;
  badgeLeft: string;
  badgeRight?: string;
  repoUrl?: string;
  repoLabel?: string;
  status: string;
  category: string;
  highlights: ProjectHighlight[];
  cardPoints: string[];
  features: { title: string; detail: string }[];
  techCard: string[];
  techAll: string[];
  endpoints?: ProjectEndpoint[];
  architecture?: string;
  screenshots?: ProjectScreenshot[];
  setupCommands?: string;
}

export const projects: readonly ProjectDetail[] = [
  {
    slug: 'edupulse',
    path: '/project-edupulse',
    name: 'EduPulse',
    subtitle: 'AI-Powered Student Dropout Prediction & Intervention System',
    shortDesc:
      'AI-Powered Student Dropout Prediction & Intervention System. Full-stack ML platform with a FastAPI backend, Pydantic-validated REST endpoints (/predict/dropout, /predict/analyze, /chat/student), and a Streamlit dashboard with Plotly visualizations.',
    overview: [
      'EduPulse is a full-stack machine learning and Explainable AI (XAI) platform designed to predict student dropout risk using academic, behavioral, and socioeconomic data, then translate predictions into clear root-cause reasoning and actionable intervention plans.',
      'Beyond binary risk scoring, it pairs ensemble ML models (Random Forest, XGBoost, and LightGBM) trained on 50K+ student records with a RAG-based conversational AI mentor backed by LangChain, ChromaDB, and Groq API — all served through a FastAPI backend and a dual-column Streamlit dashboard.',
    ],
    bannerSrc: 'https://opengraph.githubassets.com/1/HackerXTEch/EduPulse',
    bannerAlt: 'EduPulse repository preview',
    badgeLeft: '98.7% F1-score',
    badgeRight: 'ML · RAG',
    repoUrl: 'https://github.com/HackerXTEch/EduPulse',
    repoLabel: 'HackerXTEch/EduPulse',
    status: 'Completed · Open Source',
    category: 'AI / Machine Learning · Full-Stack',
    highlights: [
      { label: 'Model Performance', value: '98.7% F1-score' },
      { label: 'Training Dataset', value: '50K+ records' },
      { label: 'Ensemble Models', value: 'RF · XGBoost · LightGBM' },
      { label: 'Vector Store', value: 'ChromaDB (RAG)' },
    ],
    cardPoints: [
      'Ensemble models (Random Forest, XGBoost, LightGBM) trained on 50K+ student records, achieving 98.7% F1-score.',
      'RAG-based explainable AI using LangChain and ChromaDB, plus a "What-If" simulation engine to quantify intervention strategies.',
    ],
    features: [
      {
        title: 'Explainable AI (XAI) Reasoning Engine',
        detail:
          'Synthesizes model probabilities and feature contributions from LightGBM, XGBoost, and Random Forest into plain-language diagnostic summaries explaining why a student is flagged safe or at risk.',
      },
      {
        title: 'Dynamic "What-If" Intervention Simulator',
        detail:
          'Re-runs model inference on modified input features alongside rule-based intervention logic to quantify how specific actions shift dropout risk for academic advisors.',
      },
      {
        title: 'Conversational RAG AI Mentor',
        detail:
          'Uses LangChain, ChromaDB vector storage, and Groq API to ground LLM-generated advice in historical teacher notes, reducing hallucinations during advisor and student conversations.',
      },
      {
        title: 'Dual-Column Streamlit Dashboard',
        detail:
          'Pairs a conversational AI mentor on the left with an on-demand document artifact panel on the right featuring Plotly visualizations, risk gauges, radar charts, and model comparison tables.',
      },
    ],
    techCard: [
      'Python',
      'FastAPI',
      'Streamlit',
      'Scikit-learn',
      'XGBoost',
      'LightGBM',
      'LangChain',
      'Groq API',
    ],
    techAll: [
      'Python 3.11+',
      'FastAPI',
      'Pydantic',
      'Streamlit',
      'Plotly',
      'Scikit-learn',
      'XGBoost',
      'LightGBM',
      'LangChain',
      'ChromaDB',
      'Groq API',
      'Uvicorn',
    ],
    endpoints: [
      {
        method: 'POST',
        path: '/predict/dropout',
        description:
          'Runs numeric inference to return dropout probability along with quantified "What-If" risk-reduction estimates.',
      },
      {
        method: 'POST',
        path: '/predict/analyze',
        description:
          'Calls the Reasoning and Intervention engines to return LLM-generated root-cause analysis and prescriptive plans.',
      },
      {
        method: 'POST',
        path: '/chat/student',
        description:
          'Engages the RAG-grounded conversational mentor using the student profile, current risk score, and retrieved teacher notes.',
      },
      {
        method: 'GET',
        path: '/metrics',
        description:
          'Fetches the latest model evaluation metrics (F1, Accuracy, Precision, Recall) for dashboard reporting.',
      },
    ],
    architecture: `EduPulse/
├── api/
│   └── main.py              # FastAPI REST endpoints (/predict/dropout, /predict/analyze, /chat/student, /metrics)
├── dashboard/
│   ├── app.py               # Dual-column Streamlit UI + artifact panel
│   └── chat_assistant.py    # Conversational AI mentor components
├── data/
│   ├── generate_data.py     # 50K+ synthetic student records generator
│   └── generate_teacher_notes.py
├── models/                  # Trained .pkl models & evaluation metadata
├── scripts/
│   └── train_pipeline.py    # End-to-end ingestion, training & evaluation
└── src/
    ├── ingestion/  preprocessing/  training/  evaluation/
    ├── reasoning/           # Explainable AI (XAI) engine
    ├── intervention/        # What-If & rule-based mitigation logic
    ├── rag/                 # LangChain + ChromaDB retriever & vector store
    └── services/            # External LLM & DB service wrappers`,
    setupCommands: `git clone https://github.com/HackerXTEch/EduPulse.git
cd EduPulse

python -m venv venv
venv\\Scripts\\activate        # macOS/Linux: source venv/bin/activate
pip install -r requirements.txt

# Add GROQ_API_KEY to a local .env file
python data/generate_data.py
python data/generate_teacher_notes.py
python scripts/train_pipeline.py

# Start FastAPI backend (http://localhost:8000/docs)
python -m uvicorn api.main:app --reload

# Start Streamlit dashboard (http://localhost:8501)
python -m streamlit run dashboard/app.py`,
  },
  {
    slug: 'urbanfit',
    path: '/project-urbanfit',
    name: 'UrbanFit',
    subtitle: 'Full-Stack Fashion E-Commerce Platform',
    shortDesc:
      'Full-Stack Fashion E-Commerce Platform built end-to-end with a SQLite catalog schema and RESTful Express.js APIs for authentication, cart, wishlist, and filtering.',
    overview: [
      'UrbanFit is an end-to-end full-stack fashion e-commerce platform built with React 18, Vite, Node.js/Express, and SQLite. It organizes streetwear and everyday essentials across men’s, women’s, and kids’ categories with a responsive storefront designed to feel fast on both desktop and mobile.',
      'The backend powers authentication (with bcrypt.js password hashing), product catalog queries, filtering, cart, wishlist, and order history across dedicated SQLite databases, while the React frontend manages global state through Context API and client-side routing via React Router.',
    ],
    bannerSrc: 'https://raw.githubusercontent.com/HackerXTEch/UrbanFit-Ecommerce/main/screenshots/homepage.png',
    bannerAlt: 'UrbanFit storefront homepage screenshot',
    badgeLeft: '100+ items · 12+ categories',
    badgeRight: 'React · Express',
    repoUrl: 'https://github.com/HackerXTEch/UrbanFit-Ecommerce',
    repoLabel: 'HackerXTEch/UrbanFit-Ecommerce',
    status: 'In Development · Open Source',
    category: 'Full-Stack Web Application',
    highlights: [
      { label: 'Product Catalog', value: '100+ items' },
      { label: 'Categories', value: '12+ categories' },
      { label: 'Frontend', value: 'React 18 · Vite' },
      { label: 'Database', value: 'SQLite (multi-db)' },
    ],
    cardPoints: [
      'Responsive React frontend with Context API for global state, React Router for navigation, and bcrypt.js password hashing.',
    ],
    features: [
      {
        title: 'Multi-Category Storefront & Filtering',
        detail:
          'Curated collections and featured picks across men’s, women’s, and kids’ apparel with category browsing, filtering, and dedicated size guides.',
      },
      {
        title: 'Secure Accounts & Password Hashing',
        detail:
          'User registration, login, personal profiles, and order history backed by RESTful Express.js APIs and bcrypt.js password hashing.',
      },
      {
        title: 'Cart, Wishlist & Checkout Flow',
        detail:
          'Global cart and account state handled with React Context API, flowing smoothly into multi-step checkout, order tracking, and cancellation support.',
      },
      {
        title: 'Community, Size Guide & FAQ Pages',
        detail:
          'Complete storefront experience including sizing charts (adult and kids 2–14 years), community section, contact page, and interactive FAQ.',
      },
    ],
    techCard: ['React 18', 'Node.js/Express', 'SQLite', 'React Router', 'Vite'],
    techAll: [
      'React 18',
      'JavaScript (ES6+)',
      'React Router',
      'Context API',
      'Vite',
      'Node.js',
      'Express.js',
      'SQLite',
      'bcrypt.js',
      'REST APIs',
    ],
    architecture: `UrbanFit-Ecommerce/
├── src/
│   ├── components/          # Reusable UI components
│   ├── context/             # Global state management (Context API)
│   ├── pages/               # Storefront, category, account, checkout, FAQ
│   ├── services/            # REST API client wrappers
│   └── utils/               # Shared helpers
├── server/
│   ├── index.js             # Express.js REST API server
│   ├── db.js / auth.db      # Authentication & bcrypt user storage
│   ├── productsDb.js / products.db
│   └── ordersDb.js / orders.db
└── screenshots/             # UI previews`,
    screenshots: [
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanFit-Ecommerce/main/screenshots/homepage.png',
        alt: 'UrbanFit homepage',
        caption: 'Homepage & featured fashion drops',
      },
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanFit-Ecommerce/main/screenshots/categorypage.png',
        alt: 'UrbanFit category browsing page',
        caption: 'Multi-category catalog browsing',
      },
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanFit-Ecommerce/main/screenshots/features.png',
        alt: 'UrbanFit featured collection',
        caption: 'Featured collection & product highlights',
      },
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanFit-Ecommerce/main/screenshots/account.png',
        alt: 'UrbanFit user account page',
        caption: 'User profile & order history',
      },
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanFit-Ecommerce/main/screenshots/checkout1.png',
        alt: 'UrbanFit checkout step 1',
        caption: 'Checkout flow — order summary',
      },
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanFit-Ecommerce/main/screenshots/sizehandle.png',
        alt: 'UrbanFit size guide',
        caption: 'Built-in sizing reference guide',
      },
    ],
    setupCommands: `git clone https://github.com/HackerXTEch/UrbanFit-Ecommerce.git
cd UrbanFit-Ecommerce
npm install

# Start backend Express server
npm run start:server

# Start frontend Vite dev server (http://localhost:5173)
npm run dev`,
  },
  {
    slug: 'urban-brew',
    path: '/project-urban-brew',
    name: 'Urban Brew',
    subtitle: 'Coffee E-Commerce Web App',
    shortDesc:
      "Coffee E-Commerce Web App built with Django's MVT architecture — covering product browsing, customization, gift sets, and digital gift cards with an interactive, mood-themed UI.",
    overview: [
      "Urban Brew is a full-stack coffee ordering and gifting platform built using Python and Django's Model-View-Template (MVT) architecture, unifying backend commerce logic and frontend templates in a single cohesive codebase.",
      'It supports curated coffee browsing, drink customization, seasonal specials, gift sets, digital gift cards, and brewing accessories — paired with Django REST API endpoints for real-time menu updates, order management, payment gateway integration, and bcrypt-secured authentication.',
    ],
    bannerSrc: 'https://raw.githubusercontent.com/HackerXTEch/UrbanBrew-coffeeapp/main/screenshots/Homepage.png',
    bannerAlt: 'Urban Brew homepage screenshot',
    badgeLeft: 'Django MVT',
    badgeRight: 'Python · REST',
    repoUrl: 'https://github.com/HackerXTEch/UrbanBrew-coffeeapp',
    repoLabel: 'HackerXTEch/UrbanBrew-coffeeapp',
    status: 'Completed · Open Source',
    category: 'Full-Stack Web Application',
    highlights: [
      { label: 'Architecture', value: 'Django MVT' },
      { label: 'Backend', value: 'Python · Django REST' },
      { label: 'Database', value: 'SQLite' },
      { label: 'Auth', value: 'bcrypt-secured' },
    ],
    cardPoints: [
      'Django REST API endpoints for real-time menu updates, order management, payment gateway integration, and bcrypt-secured auth.',
    ],
    features: [
      {
        title: 'Signature Coffee & Customization',
        detail:
          'Browse signature blends, instant coffees, and seasonal specials with customization options tailored to each customer order.',
      },
      {
        title: 'Gift Sets & Digital Gift Cards',
        detail:
          'Dedicated gifting flows for curated gift sets, electronic gift cards, and subscription boxes alongside brewing accessories.',
      },
      {
        title: 'Real-Time Menu & Order Management APIs',
        detail:
          'Django REST API endpoints power real-time menu updates, order management, and payment gateway integration with bcrypt-secured authentication.',
      },
      {
        title: 'Mood-Themed Interactive UI',
        detail:
          'Warm, cozy storefront interface with mood-based themes designed around coffee rituals and responsive browsing.',
      },
    ],
    techCard: ['Python', 'Django'],
    techAll: [
      'Python',
      'Django',
      'Django REST API',
      'HTML',
      'CSS',
      'SQLite',
      'bcrypt',
    ],
    architecture: `UrbanBrew-coffeeapp/
├── manage.py
├── diary/                   # Django project settings & URL routing
├── home/                    # App views, models & commerce logic
├── templates/               # HTML templates (home, gifts, instant, accessories, contact)
├── static/                  # CSS, images & frontend assets
├── db.sqlite3               # Local SQLite database
└── screenshots/             # UI previews`,
    screenshots: [
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanBrew-coffeeapp/main/screenshots/Homepage.png',
        alt: 'Urban Brew homepage',
        caption: 'Storefront homepage',
      },
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanBrew-coffeeapp/main/screenshots/homepag2.png',
        alt: 'Urban Brew homepage showcase',
        caption: 'Featured blends & navigation',
      },
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanBrew-coffeeapp/main/screenshots/instantcoffee.png',
        alt: 'Urban Brew instant coffee collection',
        caption: 'Instant coffee catalog',
      },
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanBrew-coffeeapp/main/screenshots/gifts.png',
        alt: 'Urban Brew gift sets page',
        caption: 'Curated gift sets & digital gift cards',
      },
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanBrew-coffeeapp/main/screenshots/accessories.png',
        alt: 'Urban Brew accessories page',
        caption: 'Brewing equipment & accessories',
      },
      {
        src: 'https://raw.githubusercontent.com/HackerXTEch/UrbanBrew-coffeeapp/main/screenshots/aboutus.png',
        alt: 'Urban Brew about us page',
        caption: 'Brand story & about page',
      },
    ],
    setupCommands: `git clone https://github.com/HackerXTEch/UrbanBrew-coffeeapp.git
cd UrbanBrew-coffeeapp
pip install -r requirements.txt
python manage.py runserver

# Open http://localhost:8000`,
  },
  {
    slug: 'jharkhand-exit-poll',
    path: '/project-jharkhand-exit-poll',
    name: 'Jharkhand Exit Poll Dashboard',
    subtitle: 'Survey Analytics & Geospatial Visualization in R',
    shortDesc:
      'Visual dashboard built in R summarizing 500+ survey entries across 5 constituencies, with interactive ggplot2 bar charts, pie charts, and choropleth maps illustrating party-wise vote share and voter turnout trends across Jharkhand districts.',
    overview: [
      'The Jharkhand Exit Poll Dashboard analyzes 500+ survey entries collected across 5 constituencies to present clear, accessible summaries of party-wise vote share and district-level voter turnout trends.',
      'Built entirely in R using ggplot2, it combines comparative bar charts, proportional pie charts, and geographic choropleth maps so viewers can spot regional voting patterns at a glance.',
    ],
    badgeLeft: '500+ survey entries',
    badgeRight: 'R · ggplot2',
    status: 'Completed',
    category: 'Data Visualization & Analytics',
    highlights: [
      { label: 'Survey Sample', value: '500+ entries' },
      { label: 'Coverage', value: '5 constituencies' },
      { label: 'Language', value: 'R' },
      { label: 'Chart Library', value: 'ggplot2' },
    ],
    cardPoints: [
      'Designed interactive ggplot2 visualizations including bar charts, pie charts, and choropleth maps to illustrate party-wise vote share and voter turnout trends across Jharkhand districts.',
    ],
    features: [
      {
        title: 'Multi-Constituency Survey Aggregation',
        detail:
          'Processes and summarizes 500+ survey entries across 5 constituencies to compute party-wise vote share and regional turnout metrics.',
      },
      {
        title: 'Comparative Bar & Pie Charts',
        detail:
          'Uses ggplot2 bar charts and pie charts to present clean visual comparisons of party preference and voter composition.',
      },
      {
        title: 'District-Level Choropleth Maps',
        detail:
          'Renders geographic choropleth maps illustrating voter turnout and vote share variation across Jharkhand districts.',
      },
    ],
    techCard: ['R', 'ggplot2'],
    techAll: ['R', 'ggplot2', 'Data Visualization', 'Survey Analysis', 'Choropleth Mapping'],
  },
] as const;

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return projects.find((p) => p.slug === slug);
}
