export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  score: string;
  highlight: string;
  isCurrent?: boolean;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  duration: string;
  type: string;
  highlights: string[];
  outcome: string;
  tags?: string[];
  certificatePreview?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  category: "GenAI & RAG" | "Agents & ML" | "Interactive Apps";
  featuredRank: number;
  shortDescription: string;
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  architectureSteps: string[];
  verifiedOutcomes: string[];
  githubUrl: string;
  liveUrl?: string;
  visualTheme: "cyan" | "blue" | "indigo" | "emerald" | "violet" | "sky";
  visualModules: { label: string; value: string }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  previewImage: string;
  category: "Core Resume" | "AI & Cloud" | "Programming & Recognition";
  summary: string;
}

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  context: string;
  source: string;
}

export const PROFILE = {
  initials: "KSC",
  name: "Kritesh Singh Chouhan",
  headline: "Building Intelligent Solutions with AI.",
  roleTitle: "AI/ML Engineer | Generative AI Developer | Python Developer",
  intro:
    "I'm a Computer Science student specializing in Artificial Intelligence and Machine Learning, passionate about building intelligent applications using Python, Generative AI, LLMs, RAG pipelines, and AI-powered technologies.",
  availability: "Open to AI/ML Internships & GenAI Collaborations",
  location: "Pali, Rajasthan, India",
  email: "kschouhanpali@gmail.com",
  phone: "+91-9001325950",
  githubUsername: "kschouhanpali-coder",
  githubUrl: "https://github.com/kschouhanpali-coder",
  linkedinUrl: "https://www.linkedin.com/in/kritesh-singh-chouhan-5396b5328/",
  resumePath: "/Kritesh_Singh_Chouhan_Resume.pdf",
  resumeFileName: "Kritesh_Singh_Chouhan_Resume.pdf",
  philosophyQuote:
    "The best AI applications aren't built with more compute alone — they're engineered with clear context, structured evaluation, and reliable fallback architectures.",
} as const;

export const ABOUT_HIGHLIGHTS = [
  {
    title: "AI/ML Specialization",
    description:
      "Pursuing B.Tech in Artificial Intelligence (Machine Learning) at JIET Jodhpur with a 9.09/10 CGPA and strong grounding in DSA, OS, and OOPs.",
  },
  {
    title: "Generative AI & Prompt Engineering",
    description:
      "Certified Generative AI & Prompt Engineering trainee (92% final score) experienced in structured prompt design, token monitoring, and LLM API orchestration.",
  },
  {
    title: "RAG Architecture & Evaluation",
    description:
      "Built end-to-end Retrieval-Augmented Generation pipelines combining PDF/DOCX/URL ingestion, TF-IDF & vector retrieval (ChromaDB/FAISS), and live evaluation metrics.",
  },
  {
    title: "Multi-Agent & Resilient LLM Systems",
    description:
      "Architected multi-persona AI agent dashboards with dual-provider routing (Google Gemini primary + Groq Llama fallback) to sustain high reliability.",
  },
];

export const ENGINEERING_PRINCIPLES = [
  { index: "01", name: "Clarity", detail: "Precise prompt contracts with zero ambiguity." },
  { index: "02", name: "Context", detail: "Grounded retrieval over generic model guesses." },
  { index: "03", name: "Resilience", detail: "Multi-LLM fallback routing when quotas fail." },
  { index: "04", name: "Evaluation", detail: "Measure precision, faithfulness, recall, and latency." },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Artificial Intelligence (Machine Learning)",
    institution: "Jodhpur Institute of Engineering and Technology",
    location: "Jodhpur, Rajasthan",
    duration: "2024 – 2028",
    score: "CGPA: 9.09 / 10",
    highlight:
      "Specializing in Machine Learning, Generative AI, Data Structures & Algorithms, and Operating Systems while shipping deployed AI applications.",
    isCurrent: true,
  },
  {
    degree: "Senior Secondary Examination (CBSE) — Class XII",
    institution: "Rainbow Public School",
    location: "Pali, Rajasthan",
    duration: "July 2023 – April 2024",
    score: "Percentage: 69%",
    highlight: "Completed CBSE Senior Secondary science curriculum.",
  },
  {
    degree: "Secondary Examination (CBSE) — Class X",
    institution: "Rainbow Public School",
    location: "Pali, Rajasthan",
    duration: "July 2021 – April 2022",
    score: "Percentage: 70%",
    highlight: "Completed CBSE Secondary foundational curriculum.",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Generative AI & Prompt Engineering Trainee",
    organization: "SIN School of AI",
    location: "JIET Jodhpur",
    duration: "May 2026 – Jul 2026",
    type: "4-Week Certified Internship · JIET Jodhpur",
    highlights: [
      "Completed an intensive 4-week certified summer internship in Generative AI and Prompt Engineering hosted at Jodhpur Institute of Engineering and Technology.",
      "Engineered structured prompts for Large Language Models and built interactive Streamlit web applications integrating backend databases and multiple LLM APIs.",
      "Monitored token consumption, prompt efficiency, and API response behavior across workflows, graduating with a 92% final assessment score.",
    ],
    outcome:
      "Graduated with a 92% final score, deploying AI-powered applications end-to-end.",
    tags: ["Gen AI", "Python", "Streamlit", "Prompt Engineering", "LLM APIs"],
    certificatePreview: "/certificates/sin-genai-internship.png",
  },
  {
    role: "Python Developer Trainee",
    organization: "Jodhpur Institute of Engineering and Technology",
    location: "Jodhpur, Rajasthan",
    duration: "Jun 2025",
    type: "In-House Summer Training · Project-Based Python Programming",
    highlights: [
      "Completed project-based in-house summer training in Python programming during first-year B.Tech CSE (AI & ML), building interactive applications with Python and Pygame.",
      "Implemented modular functions, event-driven input handling, and clean state management across structured hands-on lab assignments and mini-projects.",
      "Applied systematic debugging workflows and clean code organization to test, refine, and deliver working end-to-end Python applications.",
    ],
    outcome:
      "Certified completion under JIET Training & Placement and ECE mentorship.",
    tags: ["Python", "Pygame"],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages & Frameworks",
    subtitle: "Core languages, ML & LLM libraries",
    items: [
      "C",
      "Python",
      "Java",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "LangChain",
      "LangGraph",
    ],
  },
  {
    id: "tools",
    title: "Tools & Databases",
    subtitle: "Storage, version control & containers",
    items: ["Supabase", "Git", "GitHub", "VS Code", "Docker"],
  },
  {
    id: "ai-concepts",
    title: "AI & Core Concepts",
    subtitle: "Applied machine intelligence & RAG",
    items: [
      "Machine Learning",
      "Generative AI & LLMs",
      "Retrieval-Augmented Generation (RAG)",
    ],
  },
  {
    id: "coursework",
    title: "Computer Science",
    subtitle: "Core engineering foundations",
    items: [
      "Object Oriented Programming (OOPs)",
      "Data Structures & Algorithms",
      "Operating Systems",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "resumeiq",
    name: "ResumeIQ",
    tagline: "AI Resume Analyzer & Optimizer",
    category: "GenAI & RAG",
    featuredRank: 1,
    shortDescription:
      "AI-powered resume intelligence platform that scores resumes against target job descriptions, diagnoses skill gaps, rewrites bullets, and generates personalized 2-year career roadmaps.",
    problemStatement:
      "Freshers and early-career applicants struggle to objectively measure resume-job fit, predict ATS pass rates, and identify missing domain keywords before applying.",
    solution:
      "Built a multi-module Streamlit analyzer backed by Anthropic Claude and Groq APIs (with automatic provider fallback) to parse PDF/DOCX resumes, score across Technical, Experience, and Presentation dimensions, rewrite weak bullets, audit GitHub/LinkedIn profiles, and generate tailored interview prep.",
    keyFeatures: [
      "3-dimension ATS evaluation (Technical, Experience, Presentation) with pass-rate prediction",
      "JD keyword matching, missing-skill detection, and upskilling recommendations",
      "AI bullet rewriting focused on action verbs and quantified impact",
      "GitHub and LinkedIn profile intelligence audit & 2-year career roadmap generator",
      "Automatic LLM provider fallback between Claude AI and Groq API",
    ],
    technologies: [
      "Python",
      "Streamlit",
      "Groq API",
      "Claude AI",
      "NLP",
      "PDF/DOCX Parsing",
    ],
    architectureSteps: [
      "PDF / DOCX Upload & Text Extraction",
      "Target JD Parsing & Keyword Normalization",
      "Dual-LLM Scoring Engine (Claude + Groq Fallback)",
      "3-Axis ATS Radar & Bullet Rewriter",
      "Roadmap, Profile Audit & Interview Prep Export",
    ],
    verifiedOutcomes: [
      "Lifted average ATS scores by 15+ points across 1,000+ analyzed resumes (per resume)",
      "Reported 78% interview success rate and 4.8/5 user satisfaction (per resume)",
      "Deployed live on Streamlit Cloud with full source on GitHub",
    ],
    githubUrl: "https://github.com/kschouhanpali-coder/ResumeIQ",
    liveUrl: "https://resumeiq-aybfmvsyuvh5mra4savae2.streamlit.app",
    visualTheme: "cyan",
    visualModules: [
      { label: "Scoring Axes", value: "Tech · Exp · UI" },
      { label: "LLM Routing", value: "Claude → Groq" },
      { label: "ATS Lift", value: "+15 pts avg" },
    ],
  },
  {
    slug: "rag-forge",
    name: "RAG-Forge",
    tagline: "Interactive RAG Pipeline Studio",
    category: "GenAI & RAG",
    featuredRank: 2,
    shortDescription:
      "Transparent 6-stage RAG engineering studio to ingest PDF/DOCX/TXT and batch URLs, tune Top-K & temperature live, trace retrieval chunks, and evaluate faithfulness & latency.",
    problemStatement:
      "Most RAG workflows operate as opaque black boxes, making it hard to diagnose whether poor answers stem from chunking, vector retrieval, ranking, or generation.",
    solution:
      "Architected an interactive 6-stage pipeline studio (Query → Clean → TF-IDF Vectorize → ChromaDB Retrieve → Rank → Gemini Generate) with live parameter sliders, post-ingest similarity verification, radar-chart RAG evaluation metrics, and CSV history export.",
    keyFeatures: [
      "Multi-format ingestion for PDF, DOCX, TXT, and single/batch URL scraping (BeautifulSoup4)",
      "Real-time Chat Laboratory exposing retrieved chunks, cosine similarity scores, and latency",
      "Live Top-K and LLM temperature tuning controls",
      "Automated RAG evaluation tracking precision, answer relevancy, faithfulness, and context recall",
      "Radar-chart analytics dashboard and CSV execution export",
    ],
    technologies: [
      "Python",
      "Streamlit",
      "Google Gemini",
      "ChromaDB",
      "Scikit-learn (TF-IDF)",
      "PyPDF2",
      "BeautifulSoup4",
    ],
    architectureSteps: [
      "Document & Batch URL Extraction",
      "Text Cleaning & Chunking",
      "Scikit-learn TF-IDF Vectorization",
      "ChromaDB Persistent Retrieval & Ranking",
      "Gemini Generation + 4-Metric RAG Evaluation",
    ],
    verifiedOutcomes: [
      "Real-time precision, faithfulness, recall, and latency telemetry with radar-chart analytics",
      "Engineered to target >80% across all four RAG evaluation metrics (per resume)",
      "Live interactive Chat Laboratory deployed on Streamlit Cloud",
    ],
    githubUrl: "https://github.com/kschouhanpali-coder/RAG-Forge",
    liveUrl: "https://rag-forge-au3fkjxa6oqcfyvk246t7n.streamlit.app/Chat",
    visualTheme: "blue",
    visualModules: [
      { label: "Pipeline", value: "6 Stages" },
      { label: "Vector DB", value: "ChromaDB" },
      { label: "Evaluation", value: "4 Metrics" },
    ],
  },
  {
    slug: "nova-agent",
    name: "Nova-Agent",
    tagline: "Multi-Agent AI Platform",
    category: "Agents & ML",
    featuredRank: 3,
    shortDescription:
      "Multi-agent AI platform orchestrating five domain-specialized personas backed by LangChain RAG retrieval, Google Gemini primary inference, and automatic Groq Llama fallback.",
    problemStatement:
      "Single-persona chatbots produce generic responses on specialized domains and fail outright when a single LLM provider experiences quota limits or downtime.",
    solution:
      "Designed five domain-expert AI personas spanning AI safety, AGI strategy, scientific AI, sovereign/vernacular AI, and SaaS strategy, unified behind a LangChain RAG knowledge layer, a dual-LLM failover router (Gemini → Groq/Llama 3), and a live Modules Dashboard.",
    keyFeatures: [
      "5 specialized AI personas with distinct domain knowledge and reasoning framing",
      "RAG-enhanced responses via LangChain knowledge retrieval",
      "Dual-LLM reliability layer: Google Gemini primary with seamless Groq (Llama 3) fallback",
      "Modules Dashboard tracking core network status, active agents, and latency",
      "Dynamic API key management and real-time Neural Chat interface",
    ],
    technologies: [
      "Python",
      "Streamlit",
      "LangChain",
      "Google Gemini",
      "Groq (Llama 3)",
      "RAG",
    ],
    architectureSteps: [
      "Persona & Intent Routing",
      "LangChain RAG Context Retrieval",
      "Primary Inference (Google Gemini)",
      "Automatic Quota Failover (Groq Llama 3)",
      "Modules Health & Latency Telemetry",
    ],
    verifiedOutcomes: [
      "Achieved 99.9% uptime with 16.2ms average dashboard routing latency (per resume)",
      "Live production deployment on Streamlit Cloud",
    ],
    githubUrl: "https://github.com/kschouhanpali-coder/Nova-Agent",
    liveUrl: "https://nova-agent-iayjoag9muyfjsruawenmh.streamlit.app",
    visualTheme: "indigo",
    visualModules: [
      { label: "Agents", value: "5 Personas" },
      { label: "Failover", value: "Gemini → Groq" },
      { label: "Reliability", value: "99.9% Uptime" },
    ],
  },
  {
    slug: "jiet-ai-assistant",
    name: "JIET AI Assistant",
    tagline: "Campus Knowledge RAG Chatbot",
    category: "GenAI & RAG",
    featuredRank: 4,
    shortDescription:
      "Source-backed Retrieval-Augmented Generation assistant for JIET Jodhpur covering admissions, placements, B.Tech programs, and campus facilities with a live RAG Inspector.",
    problemStatement:
      "Prospective and current students had to search across scattered PDFs and institutional pages to find reliable answers about admissions, placements, and courses.",
    solution:
      "Built a FastAPI + LangChain + FAISS RAG chatbot with a clean web UI, quick campus topic prompts, tunable Top-K/Chunk Size/Overlap parameters, vector DB rebuild controls, and a transparent RAG Inspector showing exact retrieved sources.",
    keyFeatures: [
      "FAISS semantic vector search paired with LangChain retrieval",
      "Built-in RAG Inspector exposing retrieved context chunks behind every response",
      "Adjustable Top-K, Temperature, Chunk Size, and Chunk Overlap settings",
      "Dockerized FastAPI backend with Netlify-hosted frontend",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "FAISS",
      "Groq API",
      "Docker",
      "JavaScript",
    ],
    architectureSteps: [
      "Campus Knowledge Chunking (1000 chars / 150 overlap)",
      "FAISS Vector Index Construction",
      "Top-K Semantic Retrieval via FastAPI",
      "Groq LLM Grounded Answer + Source Inspector",
    ],
    verifiedOutcomes: [
      "Deployed web interface live on Netlify with Docker support for backend orchestration",
    ],
    githubUrl: "https://github.com/kschouhanpali-coder/AI-Assistant-",
    liveUrl: "https://jietassistant.netlify.app",
    visualTheme: "emerald",
    visualModules: [
      { label: "Vector DB", value: "FAISS Index" },
      { label: "Backend", value: "FastAPI" },
      { label: "UI Mode", value: "RAG Inspector" },
    ],
  },
  {
    slug: "interviewforge",
    name: "InterviewForge",
    tagline: "AI Interview Designer & Rubric Studio",
    category: "Agents & ML",
    featuredRank: 5,
    shortDescription:
      "Generates JD-grounded interview packs across Technical, Scenario, Behavioral, and Role-Fit categories with a weighted 1–5 scoring rubric and multi-LLM engine support.",
    problemStatement:
      "Campus placement panels and engineering interviewers invest substantial time translating raw job descriptions into balanced, bias-free interview questions and consistent scoring rubrics.",
    solution:
      "Developed a browser-based interview suite builder supporting role presets, configurable Easy/Medium/Hard distributions, a weighted 1–5 evaluation matrix, and four selectable engines (Smart Offline, Groq Llama 3.3 70B, Gemini 2.5 Flash, GPT-4o Mini).",
    keyFeatures: [
      "JD-grounded question generation across Technical, Scenario, Behavioral, and Role-Fit",
      "Configurable difficulty mix (default 40% Easy / 50% Medium / 10% Hard)",
      "Weighted 1–5 grading rubric: Technical Depth (50%), Relevance (30%), Difficulty (20%)",
      "Multi-engine support including a zero-key Smart Offline mode",
    ],
    technologies: [
      "JavaScript",
      "Node.js",
      "Groq (Llama 3.3 70B)",
      "Gemini 2.5 Flash",
      "GPT-4o Mini",
      "Netlify",
    ],
    architectureSteps: [
      "Job Description & Role Preset Parsing",
      "Difficulty Distribution & Category Allocation",
      "Multi-Engine Generation (Offline / Groq / Gemini / OpenAI)",
      "Weighted 1–5 Rubric & Hiring Band Synthesis",
    ],
    verifiedOutcomes: [
      "Live production web app deployed on Netlify with offline and multi-LLM modes",
    ],
    githubUrl:
      "https://github.com/kschouhanpali-coder/AI-Interviewer-Question-Generator",
    liveUrl: "https://ai-interviewer-question.netlify.app",
    visualTheme: "violet",
    visualModules: [
      { label: "Engines", value: "4 LLM Modes" },
      { label: "Categories", value: "4 Question Types" },
      { label: "Rubric", value: "1–5 Scale" },
    ],
  },
  {
    slug: "neural-genesis",
    name: "Neural Genesis",
    tagline: "Activation Functions & Gradient Flow Lab",
    category: "Agents & ML",
    featuredRank: 6,
    shortDescription:
      "Interactive deep-learning education lab for simulating single-neuron outputs, comparing six activation functions side by side, and visualizing backpropagation gradient flow.",
    problemStatement:
      "Students learning neural networks often memorize formulas for ReLU, Sigmoid, or Tanh without developing visual intuition for saturation and vanishing gradients.",
    solution:
      "Created a dark-themed Streamlit Command Hub with a Synaptic Lab (real-time Input, Weight, and Bias sliders), a 6-function Matrix View comparison, Gradient Flow backpropagation diagrams, and live KaTeX/MathJax formula rendering.",
    keyFeatures: [
      "Real-time Synaptic Lab neuron simulator with Input/Weight/Bias sliders",
      "Side-by-side Matrix View comparing six activation functions",
      "Visual Gradient Flow breakdown illustrating vanishing gradient behavior",
      "Live mathematical formula rendering via KaTeX/MathJax",
    ],
    technologies: ["Python", "Streamlit", "NumPy", "KaTeX", "Deep Learning Math"],
    architectureSteps: [
      "Interactive Parameter Controls (x, w, b)",
      "Activation Curve & Derivative Computation",
      "6-Function Matrix Comparison",
      "Backpropagation Gradient Flow Visualization",
    ],
    verifiedOutcomes: [
      "Deployed live on Streamlit Cloud as an interactive ML education tool",
    ],
    githubUrl: "https://github.com/kschouhanpali-coder/Activation-Model",
    liveUrl: "https://activation-model-83tbjhtkdhhnpbry53kwxi.streamlit.app/",
    visualTheme: "sky",
    visualModules: [
      { label: "Simulator", value: "Neuron Lab" },
      { label: "Matrix", value: "6 Activations" },
      { label: "Math", value: "Gradient Flow" },
    ],
  },
  {
    slug: "alumconnect",
    name: "AlumConnect",
    tagline: "AI-Powered Alumni Guidance Chatbot",
    category: "Interactive Apps",
    featuredRank: 7,
    shortDescription:
      "Personalized mentorship chatbot matching students with domain alumni personas for tailored career roadmaps, project ideas, resume feedback, and mock interviews.",
    problemStatement:
      "Undergraduates navigating competitive tech placements often lack accessible mentorship, structured mock interviews, and track-specific project guidance.",
    solution:
      "Built a responsive dark-themed mentorship web application with 3-step profile onboarding (education, career goal, skill level), mentor matching across 8 engineering tracks, interactive mock interview feedback, and side-by-side career path comparisons.",
    keyFeatures: [
      "3-step guided onboarding personalizing roadmaps and interview prompts",
      "Mentor matching across AI/ML, Data Science, Software Dev, Core, and Product tracks",
      "Mock Interview Mode with topic/difficulty selection and response feedback",
      "Career Roadmap, Project Ideas, and Compare Paths quick-action modules",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    architectureSteps: [
      "3-Step Student Profile Onboarding",
      "Track-Specific Alumni Persona Matching",
      "Contextual Chat & Mock Interview Engine",
      "Roadmap & Career Path Comparison",
    ],
    verifiedOutcomes: [
      "Hosted live on GitHub Pages with zero-install browser execution",
    ],
    githubUrl: "https://github.com/kschouhanpali-coder/Alumni-AI-Chatbot",
    liveUrl: "https://kschouhanpali-coder.github.io/",
    visualTheme: "cyan",
    visualModules: [
      { label: "Tracks", value: "8 Pathways" },
      { label: "Modes", value: "Mock Interview" },
      { label: "Hosting", value: "GitHub Pages" },
    ],
  },
  {
    slug: "pro-chess",
    name: "Pro-Chess",
    tagline: "Browser Chess Engine & Game Analyzer",
    category: "Interactive Apps",
    featuredRank: 8,
    shortDescription:
      "Responsive browser chess application featuring 3-tier AI opponent play, local 1v1 multiplayer, Fischer +2s time controls, move history traversal, and PGN game export.",
    problemStatement:
      "Lightweight web chess tools often omit standard PGN export, responsive timers, or clean offline AI difficulty tiers.",
    solution:
      "Engineered a zero-dependency HTML5/CSS3/JavaScript chess application with Easy/Medium/Hard AI modes, 5-minute +2s Fischer increment clocks, move-by-move history navigation, LocalStorage leaderboard tracking, and PGN export.",
    keyFeatures: [
      "Play vs AI across Easy, Medium, and Hard difficulty levels",
      "Local 1v1 multiplayer with 5-minute + 2s Fischer increment timers",
      "Move history navigation (previous/next) and undo support",
      "Standard PGN game export and persistent LocalStorage leaderboard",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "SVG/Canvas", "PGN", "LocalStorage"],
    architectureSteps: [
      "Board State & Legal Move Validation",
      "3-Level AI Move Evaluation",
      "Fischer Clock & Turn Controller",
      "PGN Serializer & LocalStorage Leaderboard",
    ],
    verifiedOutcomes: [
      "Deployed live on GitHub Pages with instant browser play",
    ],
    githubUrl: "https://github.com/kschouhanpali-coder/Pro-Chess",
    liveUrl: "https://kschouhanpali-coder.github.io/Pro-Chess/chess.html",
    visualTheme: "blue",
    visualModules: [
      { label: "AI Mode", value: "3 Tiers" },
      { label: "Clock", value: "5m + 2s" },
      { label: "Export", value: "PGN Notation" },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "infosys-prompt-engineering",
    title: "Prompt Engineering",
    issuer: "Infosys Springboard",
    date: "June 13, 2026",
    verifyUrl: "https://verify.onwingspan.com",
    previewImage: "/certificates/infosys-prompt-engineering.png",
    category: "Core Resume",
    summary:
      "Course completion credential covering structured prompting, instruction clarity, and LLM output optimization.",
  },
  {
    id: "kaggle-intro-ml",
    title: "Intro to Machine Learning",
    issuer: "Kaggle",
    date: "June 23, 2026",
    previewImage: "/certificates/kaggle-intro-ml.png",
    category: "Core Resume",
    summary:
      "Completed Kaggle Learn curriculum covering decision trees, model validation, underfitting/overfitting, and random forests.",
  },
  {
    id: "cisco-python-essentials-1",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy & OpenEDG Python Institute",
    date: "June 13, 2026",
    previewImage: "/certificates/cisco-python-essentials.png",
    category: "Core Resume",
    summary:
      "Student-level credential in Python 3 design, algorithmic problem-solving, and Python Standard Library fundamentals.",
  },
  {
    id: "infosys-c-programming",
    title: "C Programming Course",
    issuer: "Infosys Springboard",
    date: "January 4, 2025",
    verifyUrl: "https://verify.onwingspan.com",
    previewImage: "/certificates/infosys-c-programming.png",
    category: "Core Resume",
    summary:
      "Foundational systems programming credential in C syntax, memory concepts, and structured problem solving.",
  },
  {
    id: "oracle-oci-ai-foundations",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle University",
    date: "August 20, 2025",
    credentialId: "102158238OCI25AICFA",
    previewImage: "/certificates/oracle-oci-ai-foundations.png",
    category: "AI & Cloud",
    summary:
      "Oracle Certified Foundations Associate credential validating cloud AI, ML, deep learning, and generative AI concepts on OCI.",
  },
  {
    id: "ibm-prompt-engineering",
    title: "Prompt Engineering for Everyone (AI0117EN)",
    issuer: "IBM Skills Network / Cognitive Class",
    date: "July 4, 2026",
    credentialId: "f1707965a4514101b4eb3f0b364f8b3c",
    verifyUrl:
      "https://courses.cognitiveclass.ai/certificates/f1707965a4514101b4eb3f0b364f8b3c",
    previewImage: "/certificates/ibm-prompt-engineering.png",
    category: "AI & Cloud",
    summary:
      "IBM Developer Skills Network certification covering prompt patterns, zero/few-shot prompting, and applied GenAI workflows.",
  },
  {
    id: "sin-genai-internship",
    title: "Generative AI and Prompt Engineering (92% Score)",
    issuer: "SIN School of AI",
    date: "June 2026",
    credentialId: "GENAI-2026-EHICI",
    previewImage: "/certificates/sin-genai-internship.png",
    category: "AI & Cloud",
    summary:
      "4-week certified summer internship conducted at JIET Jodhpur (May 4–26, 2026) with a 92% final score.",
  },
  {
    id: "infosys-intro-ai",
    title: "Introduction to Artificial Intelligence",
    issuer: "Infosys Springboard",
    date: "September 14, 2025",
    verifyUrl: "https://verify.onwingspan.com",
    previewImage: "/certificates/infosys-intro-ai.png",
    category: "AI & Cloud",
    summary:
      "Course completion certificate covering core AI paradigms, intelligent agents, and applied machine intelligence.",
  },
  {
    id: "kaggle-pandas",
    title: "Pandas",
    issuer: "Kaggle",
    date: "June 18, 2026",
    previewImage: "/certificates/kaggle-pandas.png",
    category: "Programming & Recognition",
    summary:
      "Hands-on data manipulation, indexing, grouping, and preprocessing workflows using Python Pandas.",
  },
  {
    id: "jiet-coding-excellence",
    title: "Certificate of Excellence — Algorithmic Architecture",
    issuer: "Jodhpur Institute of Engineering and Technology",
    date: "October 1, 2026",
    credentialId: "JIET-KAPIL-2026-691640",
    previewImage: "/certificates/jiet-coding-excellence.png",
    category: "Programming & Recognition",
    summary:
      "Recognized for algorithmic engineering across C, C++, Java, and Python, mastering time-space complexity optimization.",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "cgpa",
    metric: "9.09 / 10",
    title: "Academic Excellence in B.Tech AI (ML)",
    context:
      "Maintaining a 9.09/10 CGPA in Artificial Intelligence & Machine Learning at JIET Jodhpur (2024–2028 cohort).",
    source: "Verified Academic Resume",
  },
  {
    id: "genai-score",
    metric: "92%",
    title: "Distinction in Generative AI & Prompt Engineering",
    context:
      "Completed the 4-week certified internship with SIN School of AI at JIET Jodhpur, deploying multi-LLM Streamlit apps end-to-end.",
    source: "Credential GENAI-2026-EHICI",
  },
  {
    id: "oracle-certified",
    metric: "OCI 2025",
    title: "Oracle Certified AI Foundations Associate",
    context:
      "Earned Oracle Corporation recognition in Cloud Infrastructure AI, ML, and Generative AI foundations.",
    source: "ID: 102158238OCI25AICFA",
  },
  {
    id: "hackathon-sprint",
    metric: "12-Hour",
    title: "Build-in-Public Hackathon Appreciation",
    context:
      "Selected and recognized in the 56 Minds Elite Sprint 12-Hour Non-Stop Hackathon at JIET Group of Institutions (Oct 2026).",
    source: "ID: IWW-2026-JIET-012",
  },
  {
    id: "algorithmic-excellence",
    metric: "4 Languages",
    title: "Certificate of Excellence in Algorithmic Architecture",
    context:
      "Honored by JIET Connect for solving algorithmic engineering problems across C, C++, Java, and Python (with Graph Route Architect & Star of Excellence badges).",
    source: "ID: JIET-KAPIL-2026-691640",
  },
  {
    id: "deployed-systems",
    metric: "18+ Repos",
    title: "End-to-End Shipped AI & Software Portfolio",
    context:
      "Published 18 public GitHub repositories including live Streamlit & Netlify deployments for ResumeIQ, RAG-Forge, Nova-Agent, and JIET AI Assistant.",
    source: "GitHub: kschouhanpali-coder",
  },
];

// Verified snapshot fallback when GitHub public API is rate-limited
export interface GitHubRepoSummary {
  name: string;
  description: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  liveDemo?: string;
}

export interface GitHubProfileSnapshot {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
  company: string;
  location: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  repos: GitHubRepoSummary[];
  source: "live" | "snapshot";
}

export const GITHUB_SNAPSHOT: GitHubProfileSnapshot = {
  login: "kschouhanpali-coder",
  name: "Kritesh Singh Chouhan",
  avatar_url: "https://avatars.githubusercontent.com/u/281302643?v=4",
  html_url: "https://github.com/kschouhanpali-coder",
  company: "B.Tech CSE (AI/ML) Student",
  location: "Rajasthan, India",
  public_repos: 18,
  followers: 4,
  following: 5,
  created_at: "2026-05-03T03:49:57Z",
  source: "snapshot",
  repos: [
    {
      name: "Nova-Agent",
      description:
        "Multi-agent AI dashboard with 5 domain-expert personas, RAG-enhanced knowledge, and Gemini + Groq fallback.",
      html_url: "https://github.com/kschouhanpali-coder/Nova-Agent",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-11-04T11:38:15Z",
      liveDemo: "https://nova-agent-iayjoag9muyfjsruawenmh.streamlit.app",
    },
    {
      name: "RAG-Forge",
      description:
        "Interactive 6-stage RAG studio for PDF/DOCX/URL ingestion, ChromaDB retrieval, and precision/faithfulness tracking.",
      html_url: "https://github.com/kschouhanpali-coder/RAG-Forge",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-09-28T11:38:58Z",
      liveDemo: "https://rag-forge-au3fkjxa6oqcfyvk246t7n.streamlit.app/Chat",
    },
    {
      name: "ResumeIQ",
      description:
        "AI resume analyzer & optimizer using Claude AI & Groq for ATS scoring, skill gaps, and career roadmaps.",
      html_url: "https://github.com/kschouhanpali-coder/ResumeIQ",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-09-20T13:57:47Z",
      liveDemo: "https://resumeiq-aybfmvsyuvh5mra4savae2.streamlit.app",
    },
    {
      name: "AI-Assistant-",
      description:
        "JIET AI Assistant — FastAPI + LangChain + FAISS RAG chatbot for instant institutional Q&A.",
      html_url: "https://github.com/kschouhanpali-coder/AI-Assistant-",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-09-22T03:35:36Z",
      liveDemo: "https://jietassistant.netlify.app",
    },
    {
      name: "AI-Interviewer-Question-Generator",
      description:
        "InterviewForge — Turns any job description into role-specific questions and a weighted 1–5 evaluation rubric.",
      html_url:
        "https://github.com/kschouhanpali-coder/AI-Interviewer-Question-Generator",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-10-13T03:39:10Z",
      liveDemo: "https://ai-interviewer-question.netlify.app",
    },
    {
      name: "Activation-Model",
      description:
        "Neural Genesis — Interactive activation function & backpropagation gradient flow lab.",
      html_url: "https://github.com/kschouhanpali-coder/Activation-Model",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-09-17T03:21:08Z",
      liveDemo: "https://activation-model-83tbjhtkdhhnpbry53kwxi.streamlit.app/",
    },
    {
      name: "Script-Vibe-AI",
      description:
        "AI YouTube script studio powered by Google Gemini with teleprompter mode and SEO metadata.",
      html_url: "https://github.com/kschouhanpali-coder/Script-Vibe-AI",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-09-30T12:48:20Z",
      liveDemo: "https://script-vibe-ai-mwtqtjlp27532narmb4mua.streamlit.app",
    },
    {
      name: "Vision-Forge---Image-Generation-",
      description:
        "AI text-to-image platform with curated style presets, prompt enhancement, and creations gallery.",
      html_url:
        "https://github.com/kschouhanpali-coder/Vision-Forge---Image-Generation-",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-09-20T04:51:04Z",
      liveDemo: "https://visions-forge.netlify.app",
    },
    {
      name: "Alumni-AI-Chatbot",
      description:
        "AlumConnect — Guided alumni mentorship chatbot for roadmaps, mock interviews, and resume tips.",
      html_url: "https://github.com/kschouhanpali-coder/Alumni-AI-Chatbot",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-09-19T12:32:19Z",
      liveDemo: "https://kschouhanpali-coder.github.io/",
    },
    {
      name: "Pro-Chess",
      description:
        "Modern browser chess app with 3-tier AI, 1v1 local play, Fischer clock, and PGN export.",
      html_url: "https://github.com/kschouhanpali-coder/Pro-Chess",
      language: "HTML",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-09-17T03:18:29Z",
      liveDemo: "https://kschouhanpali-coder.github.io/Pro-Chess/chess.html",
    },
    {
      name: "7-Day-Gen-AI",
      description:
        "Genetic AI Diary — Structured 7-node interactive exploration of RAG, fine-tuning, and AI agents.",
      html_url: "https://github.com/kschouhanpali-coder/7-Day-Gen-AI",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-09-19T12:39:15Z",
      liveDemo: "https://7daygenrativeai.netlify.app/",
    },
    {
      name: "AI_Chatbot",
      description:
        "Full-stack Groq LLM chatbot built with Node.js and Supabase persistence.",
      html_url: "https://github.com/kschouhanpali-coder/AI_Chatbot",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-09-26T14:41:12Z",
      liveDemo: "https://ai-chatbot-llmbased.netlify.app",
    },
  ],
};
