# Kritesh Singh Chouhan — AI/ML Engineer Portfolio

A modern, recruiter-focused portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons** in a **Deep Space AI – Electric Blue** aesthetic.

---

## Features

- **Hero & Identity Frame:** Clear 30-second recruiter summary, neural particle canvas, verified academic & internship highlights, and direct Resume Download / GitHub / LinkedIn / Email actions.
- **About & Education Timeline:** Authentic background, engineering principles, and verified education credentials (`B.Tech AI & ML — 9.09/10 CGPA`).
- **Categorized Technical Skills:** Organized by Languages, Frameworks & Libraries, AI & Core Concepts, Tools & Databases, and Coursework (with zero fabricated percentages).
- **Experience Timeline:** Certified Generative AI & Prompt Engineering internship (`SIN School of AI`, 92% score) and Project-Based Python training (`JIET`), including certificate preview.
- **Featured Projects & Dedicated Case Study Pages (`/projects/[slug]`):**
  - **ResumeIQ** — AI Resume Analyzer & Optimizer (Streamlit, Claude AI, Groq)
  - **RAG-Forge** — Interactive 6-Stage RAG Pipeline Studio (Gemini, ChromaDB, Scikit-learn TF-IDF)
  - **Nova-Agent** — Multi-Agent AI Platform (LangChain, Gemini primary, Groq Llama 3 fallback)
  - **JIET AI Assistant** — Campus RAG Chatbot (FastAPI, LangChain, FAISS, Groq)
  - **InterviewForge**, **Neural Genesis**, **AlumConnect**, and **Pro-Chess**
- **Verified Certifications Lightbox:** Real high-resolution previews of certificates from Infosys Springboard, Kaggle, Cisco Networking Academy, Oracle University, IBM Skills Network, SIN School of AI, and JIET.
- **Live GitHub Integration (`/api/github`):** Fetches live public profile and repositories for `kschouhanpali-coder` with automatic caching and graceful fallback to a verified snapshot.
- **Contact Form (`/api/contact`):** Supports Resend email delivery when configured via `RESEND_API_KEY` with an automatic `mailto:` fallback.

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── Kritesh_Singh_Chouhan_Resume.pdf   # Original verified resume
│   ├── Kritesh.pdf
│   └── certificates/                      # Verified certificate PNG/JPEG previews
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/route.ts           # Contact submission + mailto fallback
│   │   │   └── github/route.ts            # Live GitHub API + verified fallback
│   │   ├── projects/[slug]/page.tsx       # Dynamic project architecture pages
│   │   ├── globals.css                    # Deep Space AI theme tokens & utilities
│   │   ├── icon.svg                       # Custom KSC monogram favicon
│   │   ├── layout.tsx                     # Fonts & SEO metadata
│   │   ├── page.tsx                       # Main portfolio page
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── AboutEducationSection.tsx
│   │   ├── CertificationsAchievementsSection.tsx
│   │   ├── ContactFooterSection.tsx
│   │   ├── GitHubSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── NeuralBackground.tsx
│   │   ├── ProjectVisual.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SectionHeading.tsx
│   │   └── SkillsExperienceSection.tsx
│   └── data/
│       └── portfolio.ts                   # Single source of truth for verified data
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. (Optional) Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. Build for production:
   ```bash
   npm run build
   npm run start
   ```

---

## Deploying to Vercel

1. Push this repository to GitHub under `kschouhanpali-coder`.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset is automatically detected as **Next.js**.
4. (Optional) Add environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` — your production Vercel URL
   - `GITHUB_TOKEN` — optional read-only GitHub PAT to raise GitHub API rate limits
   - `RESEND_API_KEY` — optional Resend API key for direct contact form emails
5. Click **Deploy**.
