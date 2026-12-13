<div align="center">

# Kritesh Singh Chouhan — AI/ML Portfolio

A fast, responsive, SEO-friendly personal portfolio showcasing Generative AI, RAG and multi-agent projects.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-brightgreen?style=for-the-badge&logo=netlify)](https://my-portfolio-c23.netlify.app)
![Next.js](https://img.shields.io/badge/Next.js-App%20Router-black?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)

**Live:** [https://my-portfolio-c23.netlify.app](https://my-portfolio-c23.netlify.app)

</div>

---

## About

This is the source code of my personal portfolio website. I'm a B.Tech AI & ML student at JIET Jodhpur who builds practical AI applications using Python, Machine Learning, LLMs and RAG pipelines. The site presents my experience, projects, skills and resume in one place, and is built to be fast, accessible and easy to discover on search engines.

## Features

- **Single-page layout** with smooth navigation: Home, About, Work, Projects, Skills, Resume and Contact
- **Project showcase** with category filters (All, GenAI & RAG, Agents & ML, Interactive Apps), tech tags, source code and live demo links
- **Work experience timeline** with internships and training
- **Skills section** grouped by languages, tools, AI concepts and core CS
- **Dedicated resume page** at `/resume`
- **API routes** for backend functionality (see `src/app/api`)
- **SEO ready**: Open Graph and Twitter card metadata, `robots.ts` and `sitemap.ts`
- **Responsive design** that works on mobile, tablet and desktop
- **Custom favicon** via `icon.svg`

## Featured Projects

| Project | Description |
| --- | --- |
| **ResumeIQ** | AI resume analyzer and optimizer using Claude and Groq, with ATS scoring and skill-gap diagnostics |
| **RAG-Forge** | Interactive RAG pipeline studio for document retrieval and evaluation |
| **Nova-Agent** | Multi-agent AI platform for agentic workflows |
| **JIET AI Assistant** | Campus knowledge RAG chatbot |
| **InterviewForge** | AI interview designer and rubric studio |
| **Neural Genesis** | Activation functions and gradient flow lab |
| **AlumConnect** | AI-powered alumni guidance chatbot |
| **Pro-Chess** | Browser chess engine and game analyzer |

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **UI:** React, CSS (`globals.css`)
- **Linting:** ESLint
- **Deployment:** [Netlify](https://www.netlify.com/)

## Project Structure

```
Portfolio/
├── public/                # Static assets (profile image, etc.)
├── src/
│   ├── app/
│   │   ├── api/           # API routes
│   │   ├── projects/      # Projects pages
│   │   ├── resume/        # Resume page
│   │   ├── globals.css    # Global styles
│   │   ├── icon.svg       # Favicon
│   │   ├── layout.tsx     # Root layout & metadata
│   │   ├── page.tsx       # Home page
│   │   ├── robots.ts      # robots.txt generation
│   │   └── sitemap.ts     # sitemap.xml generation
│   ├── components/        # Reusable UI components
│   └── data/              # Content: projects, experience, skills
├── .env.example           # Example environment variables
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or later
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/kschouhanpali-coder/<your-repo-name>.git

# 2. Go into the project folder
cd <your-repo-name>

# 3. Install dependencies
npm install
```

### Environment Variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env.local
```

Check `.env.example` for the list of required variables.

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm run start
```

## Customization

All portfolio content lives in `src/data`. To make this portfolio your own:

1. Update your details, projects, experience and skills in `src/data`
2. Replace the profile image and resume in `public/`
3. Update site metadata in `src/app/layout.tsx`
4. Update the site URL in `src/app/sitemap.ts` and `src/app/robots.ts`

## Deployment

The site is deployed on **Netlify**. To deploy your own copy:

1. Push the project to GitHub
2. Import the repository on [Netlify](https://app.netlify.com/)
3. Add the environment variables from `.env.example` in the Netlify dashboard
4. Deploy

It also works on [Vercel](https://vercel.com/) with no extra configuration.

## Contact

**Kritesh Singh Chouhan** — AI/ML Engineer & Generative AI Developer

- Email: [kschouhanpali@gmail.com](mailto:kschouhanpali@gmail.com)
- LinkedIn: [kritesh-singh-chouhan](https://www.linkedin.com/in/kritesh-singh-chouhan-5396b5328/)
- GitHub: [kschouhanpali-coder](https://github.com/kschouhanpali-coder)
- Portfolio: [my-portfolio-c23.netlify.app](https://my-portfolio-c23.netlify.app)

I'm currently looking for AI & ML engineering internships. Feel free to reach out about roles, projects or collaborations.

---

<div align="center">

If you like this project, consider giving it a star.

© 2026 Kritesh Singh Chouhan. All rights reserved.

</div>
