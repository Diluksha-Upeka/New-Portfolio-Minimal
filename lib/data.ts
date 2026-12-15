export type ProjectCategory =
  | "ai-ml"
  | "full-stack"
  | "real-time"
  | "mlops-infra";

export interface Project {
  name: string;
  description: string;
  learning: string;
  tech: string[];
  category: ProjectCategory;
  logo: string;
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export const HERO_DATA = {
  name: "Upeka Diluksha",
  availability: "Open to AI & backend roles",
  subtitle:
    "Final-Year Computer Engineering Undergraduate, University of Ruhuna.",
  title: "Building production-ready AI systems ",
  titleHighlight: "from models to scalable software.",
  status: "Software Engineer • AI/ML • Agentic AI • RAG",
  image: "/profile.webp",
  email: "dilukshaupeka@gmail.com",
  github: "https://github.com/Diluksha-Upeka",
  linkedin: "https://www.linkedin.com/in/upeka-diluksha",
  cv: "/projects/Upeka_Diluksha_CV.pdf",
};

export const PROOF_BAR_DATA = [
  {
    color: "bg-zen-text opacity-60",
    text: "AI & ML projects deployed end-to-end (training \u2192 API \u2192 UI)",
  },
  {
    color: "bg-zen-text opacity-40",
    text: "Experience with real-time systems, pipelines & model persistence",
  },
  {
    color: "bg-zen-text opacity-20",
    text: "Research-focused: Blockchain + GNNs for vehicular networks",
  },
];

export const SHOWCASE_VIDEOS = [
  {
    id: "neurospace",
    title: "NeuroSpace Demo",
    src: "/projects/neurospace_demo.mp4",
    poster: "/projects/neurospace_demo-poster.webp",
    link: "https://github.com/Diluksha-Upeka/Neurospace",
    linkLabel: "Source",
  },
  {
    id: "context-iq",
    title: "Context IQ Demo",
    src: "/projects/contextiq-demo.mp4",
    poster: "/projects/contextiq-demo-poster.webp",
    link: "https://contextiq-rag.vercel.app/",
    linkLabel: "Live Demo",
  },
];

export const SKILL_GROUPS = [
  {
    title: "AI / ML Systems",
    summary: "LLM apps, RAG and agents, model training and evaluation.",
    skills: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "MCP",
      "Hugging Face",
      "RAG",
      "Pinecone",
      "Qdrant",
      "LLM APIs (Gemini, Llama, Groq)",
      "Whisper",
      "OpenCV",
      "scikit-learn",
      "Pandas",
    ],
  },
  {
    title: "Software Engineering",
    summary: "Typed frontends, REST and real-time APIs, mobile apps.",
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "React Native",
      "Node.js",
      "Express",
      "FastAPI",
      "Flask",
      "Socket.io",
      "Streamlit",
      "PHP / Laravel",
    ],
  },
  {
    title: "Data & Infrastructure",
    summary:
      "Streaming, pipelines, observability and the databases behind them.",
    skills: [
      "Docker",
      "GitHub Actions",
      "AWS",
      "Kafka",
      "Spark",
      "Airflow",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
      "PostgreSQL",
      "Neo4j",
      "Redis",
      "MySQL",
      "Git",
      "Linux",
    ],
  },
];

export const WORK_EXPERIENCE = [
  {
    role: "Software Engineering Intern",
    company: "Capricon Solution Pvt Ltd",
    duration: "6 Months",
    tags: ["PHP", "Laravel", "MySQL", "Enterprise Arch"],
    description:
      "Developed and maintained enterprise-level solutions, specifically focusing on a robust Point of Sale (POS) system. Handled backend logic for inventory management, sales tracking, and reporting modules to support business operations.",
    highlights: [
      {
        title: "Business Logic",
        desc: "Translated complex business requirements into clean, maintainable code within the MVC architecture. Improved processing time for end-of-day sales metric calculations by 15%.",
      },
      {
        title: "Database Design",
        desc: "Managed relational databases (MySQL) for high-transaction environments (sales/inventory data), handling peak daily loads safely and securely.",
      },
    ],
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    name: "Job Application Agent",
    description:
      "A multi-agent LangGraph system that scores your fit for a job posting, backs every claim with a quote from your resume, and only then writes the cover letter.",
    learning:
      "Built a checkpointed 13-node graph with map-reduce scoring, human-in-the-loop review, and an arithmetic verifier that drops any claim your resume can't support. Covered by 129 offline tests.",
    tech: ["LangGraph", "Groq", "FastAPI", "Streamlit", "SQLite"],
    category: "ai-ml",
    logo: "JA",
    githubUrl: "https://github.com/Diluksha-Upeka/job-app-agent",
    image: "/projects/job-agent.webp",
  },
  {
    name: "Ravel (Incident Intelligence)",
    description:
      "A supervisor agent coordinates log, metric, trace and deploy-change specialists to investigate incidents in a simulated shop backend, then proposes fixes that need human approval to run.",
    learning:
      "Designed typed LangGraph state for parallel evidence collection, durable approvals and post-action verification, observed end to end with OpenTelemetry, Prometheus and Grafana.",
    tech: [
      "LangGraph",
      "FastAPI",
      "PostgreSQL",
      "React",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
    ],
    category: "mlops-infra",
    logo: "RV",
    githubUrl: "https://github.com/Diluksha-Upeka/NexOps",
  },
  {
    name: "NeuroSpace",
    description:
      "A multi-modal GraphRAG agent that converts video lectures and research papers into a navigable knowledge graph with agentic retrieval and cross-modal navigation.",
    learning:
      "Designed cross-modal GraphRAG pipelines with multi-source ingestion and retrieval orchestration.",
    tech: ["LlamaIndex", "Neo4j", "React Flow", "FastAPI", "Docker"],
    category: "ai-ml",
    logo: "NS",
    githubUrl: "https://github.com/Diluksha-Upeka/Neurospace",
    image: "/projects/neurospace.png",
  },
  {
    name: "Enterprise MCP Ops Console",
    description:
      "A Model Context Protocol server for operations agents, with scoped tool access, hybrid vector and graph retrieval, a human approval queue for sensitive actions, and a Next.js console.",
    learning:
      "Implemented JWT and per-tool scope authorization, full audit logging, and human-in-the-loop gating over Qdrant and Neo4j retrieval.",
    tech: ["MCP", "Python", "Next.js", "Qdrant", "Neo4j", "Docker"],
    category: "ai-ml",
    logo: "MC",
    githubUrl: "https://github.com/Diluksha-Upeka/MCP",
  },
  {
    name: "ContextIQ (RAG System)",
    description:
      "Chat with your latest PDF using Gemini plus Pinecone RAG. Upload, chunk, embed, retrieve, and answer with grounded context.",
    learning:
      "Implemented reliable RAG flow with robust document chunking and grounded response generation.",
    tech: ["Python", "Streamlit", "Gemini", "Pinecone", "LangChain"],
    category: "ai-ml",
    logo: "CQ",
    githubUrl: "https://github.com/Diluksha-Upeka/contextiq-rag",
    liveUrl: "https://contextiq-rag.vercel.app/",
    image: "/projects/contextiq.png",
  },
  {
    name: "LankaDocs AI",
    description:
      "Document intelligence for Sinhala, Tamil and English PDFs: OCR fallback, hybrid BM25 and dense retrieval with reranking, and page-cited results with evidence confidence checks.",
    learning:
      "Built language-aware ingestion and Reciprocal Rank Fusion over BM25 and multilingual embeddings, with cross-encoder reranking.",
    tech: [
      "Python",
      "FastAPI",
      "Qdrant",
      "Sentence Transformers",
      "Tesseract OCR",
      "Streamlit",
    ],
    category: "ai-ml",
    logo: "LD",
    githubUrl: "https://github.com/Diluksha-Upeka/LankaDocs-AI",
  },
  {
    name: "LLM Stack From Scratch",
    description:
      "The core of the LLM and RAG stack in pure Python and NumPy: attention, chunking, k-means, an IVF vector index, tool-call validation and retries. No frameworks.",
    learning:
      "Rebuilt what FAISS, Pinecone and LangChain do under the hood to understand their trade-offs, alongside an agent loop built from scratch.",
    tech: ["Python", "NumPy", "pytest"],
    category: "ai-ml",
    logo: "LS",
    githubUrl: "https://github.com/Diluksha-Upeka/llm-stack-from-scratch",
  },
  {
    name: "Fleet Operations Data Platform",
    description:
      "A Lambda-architecture platform for a ride-hailing fleet: Kafka and Spark streaming for live metrics, Airflow for daily cost reconciliation, served by FastAPI to a React dashboard.",
    learning:
      "Chose Lambda over Kappa for two very different data sources, and joined the streaming and batch paths in one PostgreSQL serving layer.",
    tech: ["Kafka", "Spark", "Airflow", "PostgreSQL", "FastAPI", "React"],
    category: "real-time",
    logo: "FD",
    githubUrl: "https://github.com/Diluksha-Upeka/Big-Data-Project",
  },
  {
    name: "AI Data Analyst",
    description:
      "Intelligent CSV analysis tool powered by Groq and LangChain agents. Upload data and interact using natural language queries.",
    learning:
      "Built agent-powered tabular analysis workflows for natural language data interrogation.",
    tech: ["Python", "Streamlit", "LangChain", "Groq", "Pandas"],
    category: "ai-ml",
    logo: "AD",
    githubUrl: "https://github.com/Diluksha-Upeka/ai-analyst",
    liveUrl: "https://ai-data-chat.streamlit.app/",
    image: "/projects/analyst.png",
  },
  {
    name: "Resume Optimizer",
    description:
      "A Streamlit dashboard that parses resumes into structured JSON and provides an ATS score using Llama 3.",
    learning:
      "Built structured extraction pipelines with prompt design for ATS-focused feedback.",
    tech: ["Python", "Streamlit", "LangChain", "Llama 3"],
    category: "ai-ml",
    logo: "RO",
    liveUrl: "https://ai-resume-diluksha.streamlit.app/",
    image: "/projects/resume.png",
  },
  {
    name: "Salary Estimator (MLOps Pipeline)",
    description:
      "End-to-end ML system with CI/CD, Docker containerization, automated testing, and production deployment.",
    learning:
      "Implemented production MLOps flow with repeatable deployment, testing, and automation.",
    tech: ["Python", "Flask", "Docker", "GitHub Actions", "Render"],
    category: "mlops-infra",
    logo: "SE",
    githubUrl: "https://github.com/Diluksha-Upeka/salary-prediction-mlops",
    liveUrl: "https://salary-prediction-mlops.onrender.com/",
    image: "/projects/mlops.png",
  },
  {
    name: "EV Charging Booking System",
    description:
      "Real-time EV charging booking and tracking system featuring route optimization and live station monitoring.",
    learning:
      "Designed booking and tracking flows with real-time state updates for mobile-first usage.",
    tech: ["React Native", "Node.js", "Socket.io"],
    category: "full-stack",
    logo: "EV",
    githubUrl:
      "https://github.com/Diluksha-Upeka/Electric-Vehicle-Booking-System",
    liveUrl: "https://electric-vehicle-booking-system.vercel.app/",
    image: "/projects/ev.png",
  },
  {
    name: "Live Talk (Encrypted Chat App)",
    description:
      "End-to-end encrypted real-time communication platform with secure file transfer and multi-user channels.",
    learning:
      "Implemented secure real-time communication patterns and channel-based collaboration flows.",
    tech: ["React", "Redis", "Socket.io"],
    category: "real-time",
    logo: "LT",
    githubUrl: "https://github.com/Diluksha-Upeka/Real-time-Chat-App",
    liveUrl: "https://live-talk.onrender.com/",
    image: "/projects/chat.png",
  },
  {
    name: "Voxis",
    description:
      "A voice assistant named Jarvis that records audio, transcribes speech using Whisper, and generates conversational responses with Llama AI.",
    learning:
      "Built speech-to-text and response generation flow for a practical voice-driven assistant.",
    tech: ["Python", "Groq", "Whisper", "sounddevice", "NumPy", "SciPy"],
    category: "ai-ml",
    logo: "VX",
    githubUrl: "https://github.com/Diluksha-Upeka/Voxis",
  },
];

export const JOURNAL_PROJECTS = [
  {
    title: "Engineering Learning Journal",
    description:
      "A comprehensive log of my engineering journey, technical deep dives, and continuous learning.",
    tags: "Markdown / Docs",
    link: "https://github.com/Diluksha-Upeka/learning-journal",
  },
  {
    title: "AI Journal (30 Days of AI)",
    description:
      "Building AI systems from scratch daily: LLM, RAG, Agents, Vision and Analysis.",
    tags: "Python / Jupyter",
    link: "https://github.com/Diluksha-Upeka/AI-Journal.git",
  },
];

export const CURRENT_FOCUS = [
  {
    title: "Building",
    description:
      "Production-grade AI apps with clean APIs, observability, and predictable outputs.",
  },
  {
    title: "Learning",
    description:
      "LLM system prompts, structured JSON extraction, and evaluation for reliability.",
  },
  {
    title: "Open To",
    description:
      "AI/ML engineering, backend systems, and impactful product collaborations.",
  },
];
