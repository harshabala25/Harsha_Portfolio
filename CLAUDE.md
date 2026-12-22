# Portfolio Website: Harshavardhan Bala

## Goal
Build a clean, high-craft, single-page portfolio targeting Summer 2027 software engineering internships (core SWE first, AI/ML second).

## Stack & Design Rules
- **Stack:** Vite + React + TypeScript + Tailwind CSS. Ask before installing any additional npm packages.
- **Anti-Vibe-Code Guardrails (Strict):**
  - **NO** glowing gradients, blurred background blobs, glassmorphism (`backdrop-blur`), neon accents, drop shadows, or bouncy scroll-reveal animations.
  - **NO** SaaS marketing tropes (no waving hand emojis, no *"passionate about building impactful solutions"* clichés, no fake metric counters).
  - Keep transitions crisp and functional (`transition-colors duration-150`).
- **21st.dev Usage:** Restricted strictly to minimal, unstyled primitives (such as a clean light/dark theme toggle or subtle pill badge). Do not import hero sections, animated backgrounds, or heavy template grids.
- **Architecture:** Store all resume/project data in a single `src/data/portfolio.ts` file. Keep components flat, modular (`Navbar.tsx`, `Hero.tsx`, `Experience.tsx`, `Projects.tsx`, `Skills.tsx`, `Education.tsx`), and easy to explain line-by-line in a technical interview.
- **Layout & Visual Hierarchy:**
  - **Container:** Wide, balanced `max-w-4xl` (`896px`) centered layout with `px-6` and generous vertical breathing room (`py-20`).
  - **Editorial 2-Column Section Grid:** For `Experience`, `Projects`, `Skills`, and `Education`, use a clean desktop split: a sticky/aligned left column (`md:w-1/4`) for the section heading, and a wider right column (`md:w-3/4`) for the entries, separated by `1px` hairline dividers (`border-neutral-200 dark:border-neutral-800`).
  - **Top Navigation:** Minimal sticky bar with **Harshavardhan Bala** on the left, clean smooth-scroll anchor links (`Experience`, `Projects`, `Skills`, `Education`) + dark/light toggle on the right.
  - **Hero Section:** Crisp typographic header—Full name (`text-3xl font-semibold tracking-tight`), 1-line role & Summer 2027 SWE internship status, a concise 2-sentence technical summary, and clean inline text/icon links (`Email`, `GitHub`, `LinkedIn`). Include a clean, unstyled right-aligned slot for a headshot or F1TENTH hardware photo (`public/images/hero.jpg`, fallback cleanly if missing).
  - **Experience List:** Clean vertical stack inside the right column. Each entry displays role title, organization, date/location in monospace, 2–3 concise metric-driven bullets, and subtle monochrome inline pill tags for the tech stack.
  - **Projects Grid:** Structured 2-column grid of crisp, flat cards (`border border-neutral-200 dark:border-neutral-800 rounded-lg p-5`). Include a clean 16:9 screenshot slot (`public/images/<project>.png`) at the top of each card (rendering a clean architectural placeholder frame if no image is present yet), concise metric bullets, monochrome tech tags, and direct `Live ↗` / `Code ↗` links.
  - **Skills Matrix:** Cleanly aligned rows by category (`Languages`, `Frameworks`, `AI/ML & Data`, `Systems`, `Databases & Infrastructure`, `CS Fundamentals`) using subtle monochrome pill tags (`bg-neutral-100 dark:bg-neutral-900 text-xs font-mono`).
- **Typography & Palette:**
  - Pair a sharp geometric sans-serif (`Inter` or `Geist`) for headings/body with a monospace font (`JetBrains Mono` or `Geist Mono`) strictly for dates, metrics, and tech tags.
  - Matte off-white light mode (`#FAFAFA` background, `#111111` ink) and matte charcoal dark mode (`#0C0C0E` background, `#EDEDED` ink) with one restrained accent color (muted cobalt `#2563EB`) used sparingly for active links.
  - Respect `prefers-color-scheme` with a manual top-right toggle, WCAG AA contrast, and clear `focus-visible` keyboard outlines.

## Content Rules
- Rely strictly on facts in this file; never invent dates, metrics, or features.
- Never copy phrasing or buzzwords from external reference websites; write in crisp, direct engineering verbs.
- Always display the full name **Harshavardhan Bala**.
- Exclude any phone number.
- Order sections strictly: About (Hero), Experience, Projects, Skills, Education.
- Place F1TENTH engineering under Experience (Dallas Formula Racing), not Projects.
- Keep bullet points concise and scannable.

## About
- Name: Harshavardhan Bala
- Location: Dallas, TX
- Status: Seeking Summer 2027 Software Engineering Internships
- Email: harshabala025@gmail.com
- LinkedIn: https://linkedin.com
- GitHub: https://github.com
- Summary: UT Dallas CS student building full-stack applications and autonomous systems with Python, C++, Java, and TypeScript.

## Experience (newest first)

### Full-Stack Software Engineering Intern & Team Lead — The Samaritan Inn
Aug 2026 – Present | McKinney, TX
- Tech: React, TypeScript, Prisma, PostgreSQL, Salesforce CRM, RBAC
- Lead a 4-developer team building a full-stack portal for 70+ shelter staff and caseworkers with React, Prisma, and PostgreSQL, backed by a normalized schema.
- Integrated Salesforce CRM to sync scheduling and form submissions automatically.
- Built appointment-routing workflows with role-based access control (RBAC) to isolate client records.

### Telemetry & Autonomy Software Engineer — Dallas Formula Racing
Oct 2025 – Present | Richardson, TX
- Tech: ROS 2, C++, Python, Apache Kafka, Apache NiFi, CAN bus, SQL
- Built and validated a ROS 2 follow-the-gap controller in simulation and on a physical 1/10-scale F1TENTH racecar.
- Engineered an Apache Kafka and NiFi telemetry pipeline decoding raw CAN frames into SQL time-series sensor metrics.

### Undergraduate Research Assistant, O-RAN & 5G Networks — UT Dallas
Jun 2026 – Jul 2026 | Richardson, TX
- Tech: Open5GS, ocudu, srsRAN, Ubuntu, Linux, 5G/O-RAN
- Compiled Open5GS from source on Ubuntu to stand up a 5G core testbed and integrated the ocudu O-RAN stack over legacy srsRAN nodes, benchmarking throughput and latency against 3GPP/O-RAN standards.

### NLP Research Intern — UT Dallas
May 2024 – Jun 2024 | Richardson, TX
- Tech: Multimodal NLP, Dataset Curation, Evaluation Benchmarks
- Co-authored [MemeQA (ACL 2025)](https://aclanthology.org), a multimodal meme comprehension dataset.
- Annotated political memes across 7 cognitive dimensions to establish evaluation benchmarks.

## Projects

### CoFlow — AI Collaborative Workspace
Sep 2026 | HackRice
- Live: https://try-coflow.us | Repo: https://github.com
- Tech: React, TypeScript, Node.js, Supabase, Yjs, Gemini API
- Built a multiplayer editor with Monaco and Yjs CRDTs achieving sub-50ms real-time sync.
- Integrated a Gemini orchestrator that splits tasks, runs scoped agents, and isolates outputs in Git branches for human approval.

### Havel — DFW Rent Price Predictor
Jul 2026 – Aug 2026
- Live: https://vercel.app | Repo: https://github.com
- Tech: Python, FastAPI, React, scikit-learn, XGBoost
- Evaluated three regression models on HUD USER data; XGBoost hit R² 0.88 and $190 MAE versus R² 0.64 for Random Forest.
- Deployed an async FastAPI backend delivering sub-100ms inference to a React frontend.

### Zuro Automotive — P2P Vehicle Marketplace
May 2026 – Jun 2026
- Live: https://zuroautomotive.com | Repo: https://github.com
- Tech: React, Vite, Supabase, PostgreSQL
- Independently architected an 8+ table PostgreSQL schema secured with Row-Level Security.
- Added Supabase Storage multi-image uploads and real-time 17-character VIN decoding via the NHTSA API.

### NavRisk — Flight Delay Risk Platform
May 2026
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
The University of Texas at Dallas — B.S. in Computer Science (Expected May 2028)
