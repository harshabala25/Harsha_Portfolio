# Portfolio Website: Harshavardhan Bala

## Goal
Build a clean, single-page portfolio targeting Summer 2027 software engineering internships (core SWE first, AI/ML second).

## Stack & Design Rules
- **Stack:** Vite + React + TypeScript + Tailwind CSS. Ask before installing any additional npm packages.
- **21st.dev Usage:** Only use 21st.dev for minimal UI primitives (such as a clean light/dark theme toggle or subtle badge). Do not pull hero sections, animated backgrounds, or heavy card grids.
- **Architecture:** Store all resume/project data in a single `src/data/portfolio.ts` file. Keep components flat, readable, and easy to explain line-by-line in a technical interview.
- **Layout:** Centered single column (`max-w-[700px]`), generous whitespace, and subtle `1px` hairline section dividers (`border-neutral-200 dark:border-neutral-800`). No drop shadows, gradients, floating cards, or scroll animations.
- **Theme & Accessibility:** Monochrome palette (`#fafafa` / `#111111` light; `#111111` / `#ededed` dark) with one muted accent color, respecting `prefers-color-scheme` with a top-right toggle. Ensure WCAG AA contrast and clear `focus-visible` keyboard outlines.

## Content Rules
- Rely strictly on facts in this file; never invent dates, metrics, or features.
- Always display the full name **Harshavardhan Bala**.
- Exclude any phone number.
- Order sections strictly: About, Experience, Projects, Skills, Education.
- Place F1TENTH engineering under Experience (Dallas Formula Racing), not Projects.
- Keep bullet points concise and scannable.

## About
- Name: Harshavardhan Bala
- Location: Dallas, TX
- Email: harshabala025@gmail.com
- LinkedIn: https://linkedin.com
- GitHub: https://github.com
- Summary: UT Dallas CS student building full-stack applications and autonomous systems with Python, C++, Java, and TypeScript.

## Experience (newest first)

### Full-Stack Software Engineering Intern & Team Lead — The Samaritan Inn
Aug 2026 – Present | McKinney, TX
- Lead a 4-developer team building a full-stack portal for 70+ shelter staff and caseworkers with React, Prisma, and PostgreSQL, backed by a normalized schema.
- Integrated Salesforce CRM to sync scheduling and form submissions automatically.
- Built appointment-routing workflows with role-based access control (RBAC) to isolate client records.

### Telemetry & Autonomy Software Engineer — Dallas Formula Racing
Oct 2025 – Present | Richardson, TX
- Built and validated a ROS 2 follow-the-gap controller in simulation and on a physical 1/10-scale F1TENTH racecar.
- Engineered an Apache Kafka and NiFi telemetry pipeline decoding raw CAN frames into SQL time-series sensor metrics.

### Undergraduate Research Assistant, O-RAN & 5G Networks — UT Dallas
Jun 2026 – Jul 2026 | Richardson, TX
- Compiled Open5GS from source on Ubuntu to stand up a 5G core testbed and integrated the ocudu O-RAN stack over legacy srsRAN nodes, benchmarking throughput and latency against 3GPP/O-RAN standards.

### NLP Research Intern — UT Dallas
May 2024 – Jun 2024 | Richardson, TX
- Co-authored [MemeQA (ACL 2025)](https://aclanthology.org), a multimodal meme comprehension dataset.
- Annotated political memes across 7 cognitive dimensions to establish evaluation benchmarks.

## Projects

### CoFlow — AI Collaborative Workspace (Sep 2026, HackRice)
- Live: https://try-coflow.us | Repo: https://github.com
- Tech: React, TypeScript, Node.js, Supabase, Yjs, Gemini API
- Built a multiplayer editor with Monaco and Yjs CRDTs achieving sub-50ms real-time sync.
- Integrated a Gemini orchestrator that splits tasks, runs scoped agents, and isolates outputs in Git branches for human approval.

### Havel — DFW Rent Price Predictor (Jul 2026 – Aug 2026)
- Live: https://vercel.app | Repo: https://github.com
- Tech: Python, FastAPI, React, scikit-learn, XGBoost
- Evaluated three regression models on HUD USER data; XGBoost hit R² 0.88 and $190 MAE versus R² 0.64 for Random Forest.
- Deployed an async FastAPI backend delivering sub-100ms inference to a React frontend.

### Zuro Automotive — P2P Vehicle Marketplace (May 2026 – Jun 2026)
- Live: https://zuroautomotive.com | Repo: https://github.com
- Tech: React, Vite, Supabase, PostgreSQL
- Independently architected an 8+ table PostgreSQL schema secured with Row-Level Security.
- Added Supabase Storage multi-image uploads and real-time 17-character VIN decoding via the NHTSA API.

### NavRisk — Flight Delay Risk Platform (May 2026)
- Live: https://vercel.app | Repo: https://github.com
- Tech: Python, XGBoost, React, FastAPI
- Won 1st place in the EPPS–American Airlines GROW 26.2 Challenge, projecting $1.8M in annual DFW savings.
- Recalculates gate and runway delay risk live using NOAA METAR weather feeds.

## Skills
- Languages: Python, Java, C++, TypeScript, JavaScript, SQL
- Frameworks: FastAPI, React, Next.js, Node.js, Remix, React Router, REST APIs, HTTP, State Management, Responsive Design, Vitest, React Testing Library
- AI/ML & Data: scikit-learn, XGBoost, pandas, NumPy, Gemini API, ML Pipelines, ChatGPT, Claude
- Systems: ROS 2, CAN bus, Embedded Systems
- Databases & Infrastructure: PostgreSQL, Supabase, Prisma, Firebase, Apache Kafka, Apache NiFi, Docker, Linux, Git, CI/CD
- CS Fundamentals: Data Structures, Object-Oriented Design, Software Design, Component-Based Design, Probability, Statistics, Code Review, Unit Testing

## Education
The University of Texas at Dallas — B.S. in Computer Science (GPA: 3.5/4.0, Expected May 2028)
