export const profile = {
  name: "M Nikil",
  firstName: "Nikil",
  role: "CS Undergrad & AI/ML Developer",
  location: "Neuron/hidden-layer",
  email: "nikilmurugan7@gmail.com",
  phone: "+91 9080453609",
  avatar:
    "https://avatars.githubusercontent.com/u/228966261?v=4",
  tagline: "Just code and ship.",
  bio: [
  "Passionate about Large Language Models and modern AI systems, with interests in pretraining, post-training, parameter-efficient fine-tuning, inference optimization, retrieval-augmented generation (RAG), and agentic workflows. I enjoy exploring both the research and engineering behind intelligent systems and keeping up with the latest developments in AI.",

  "Currently deep into TensorTonic and challenging myself to build and ship a project every day—experimenting with new ideas, tools, and frameworks to learn by doing and develop a stronger intuition for real-world AI systems. I'm always curious about how state-of-the-art research can be translated into practical, scalable applications."
],
};

export const socials = {
  github: "https://github.com/rift11first-cyber",
  linkedin: "https://www.linkedin.com/in/nikilm/",
  twitter: "https://x.com/nicky_1020",
  email: "https://mail.google.com/mail/?view=cm&fs=1&to=nikilmurugan7@gmail.com",
  resume: "/resume.pdf",
};

export const snapshot = [
  { label: "GPA", value: "8.15 / 10" },
  { label: "Problems Solved", value: "400+" },
  { label: "Major Projects", value: "3" },
  { label: "Hackathon Finishes", value: "7" },
];

export const contribution = {
  blurb: "I identified a bug that made OpenCode sessions appear frozen at API usage limits. T3 Code highlighted the fix in its nightly release.",
  links: [
    { label: "Merged PR #61693", url: "https://github.com/pingdotgg/t3code/pull/61693" },
    { label: "Original commit", url: "https://github.com/pingdotgg/t3code/commit/0f30972" },
    { label: "Nightly release", url: "https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261221.6574" },
    { label: "CLIProxyAPI fix", url: "https://github.com/linkendr/CLIProxyAPI/pull/49" },
  ],
};

export const projects = [

  {
  title: "Spidey CLI",
  image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=600&q=80&auto=format&fit=crop",
  detail:
    "Built a lightweight CLI tool that integrates AI-powered code assistance into the developer workflow. Supports repository analysis, code understanding, project navigation, and contextual interactions from the terminal. Designed for speed, extensibility, and seamless integration with existing development environments, reducing context switching while improving productivity.",
  categories: ["AI/ML", "Developer Tools"],
  status: "Completed",
  stack: [
    "Python",
    "CLI",
    "LLMs",
    "Automation",
    "Developer Tools",
    "Terminal UI"
  ],
  links: {
    source: "https://github.com/rift11first-cyber/Spidey_cli"
  }
},
{
  title: "Agentic ADK System",
  image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80&auto=format&fit=crop",
  detail:
    "Developed an agentic AI application using Google ADK with support for multi-step reasoning, tool calling, and dynamic workflow execution. Implemented specialized agents capable of collaborating to solve complex tasks, retrieve information, and perform actions autonomously. Designed the architecture around modular agents, extensible tools, and scalable orchestration patterns to support real-world AI workflows and automation use cases.",
  categories: ["AI/ML", "Agents"],
  status: "Completed",
  stack: [
    "Python",
    "Google ADK",
    "LLMs",
    "Agentic AI",
    "Tool Calling",
    "Multi-Agent Systems",
    "Workflow Orchestration"
  ],
  links: {
    source: "https://github.com/rift11first-cyber/agentic_adk"
  }
},
  {
    title: "Audio Deepfake Detection Framework",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&q=80&auto=format&fit=crop",
    detail:
      "Implements ADSR temporal-envelope analysis and feature fusion to generalize against unseen spoofing attacks.",
    categories: ["AI/ML"],
    status: "Completed",
    stack: ["Python", "Spectral Features", "ADSR Envelope", "Feature Fusion", "Anti-Spoofing"],
    links: {
      source: "https://github.com/rift11first-cyber/deepfake_audio",
    },
  },
  {
    title: "Hybrid RAG Platform",
    image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600&q=80&auto=format&fit=crop",
    detail:
      "OCR-enabled ingestion pipeline with chunking and embeddings; hybrid dense + sparse retrieval (vector search + BM25) fused via Reciprocal Rank Fusion for accurate, low-hallucination answers.",
    categories: ["AI/ML", "Backend"],
    status: "Completed",
    stack: ["Python", "OCR", "Embeddings", "BM25", "Vector Search", "RRF"],
    links: {
      source: "https://github.com/rift11first-cyber/rag_prod",
    },
  },
  {
    title: "LoRA Ranks Comparative Analysis",
    image: "https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?w=600&q=80&auto=format&fit=crop",
    detail:
      "GPU-accelerated training and evaluation pipeline with automated inference and result visualization for parameter-efficient fine-tuning.",
    categories: ["AI/ML", "LLM"],
    status: "Study",
    stack: ["TinyLlama-1.1B", "LoRA", "Transformers", "TRL", "PEFT"],
    links: {
      source: socials.github,
    },
  },
 
  {
    title: "Codeiit",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&q=80&auto=format&fit=crop",
    detail:
      "Practice platform for competitive programming — curated problems, submissions, and progress tracking for interview prep.",
    categories: ["Practice"],
    status: "Completed",
    tag: "Built for fun",
    stack: ["HTML", "CSS", "JavaScript"],
    links: {
      live: "https://codeiittt.vercel.app/",
      source: "https://github.com/rift11first-cyber/Codeiit-",
    },
  },
];

export const projectFilters = [
  "All",
  "AI/ML",
  "LLM",
  "Backend",
  "Failed Startup",
  "Practice",
];

export const experience = [
  {
    role: "Technical Head",
    company: "GeeksforGeeks Campus Body, Amrita Vishwa Vidyapeetham",
    period: "2024 – 2025",
    url: socials.github,
    blurb:
      "Led technical workshops, coding events, and hackathon initiatives for the campus chapter — organizing peer-led sessions and driving competitive-programming participation across departments.",
  },
];

export const achievements = [
  {
    title: "Winner — Algo Crck",
    detail: "Secured first place in a competition showcasing problem-solving abilities.",
  },
  {
    title: "Winner — Code Auction",
    detail: "Demonstrated DSA skills in a competitive coding event.",
  },
  {
    title: "Runner Up — Best Engineer, Tantrosthav, Chennai",
    detail: "Proposed a solution to minimize medical waste.",
  },
  {
    title: "Second Runner Up — Ideathon PEC, Chennai",
    detail: "Developed an idea to reduce fraud in medical billing.",
  },
  {
    title: "Rank 7 — Shaastra '24, IIT Madras",
    detail: "Pitched an AI-driven concept for automating passenger onboarding.",
  },
  {
    title: "Finalist — Apogee '24, BITS Pilani",
    detail: "Proposed an online educational counseling platform.",
  },
  {
    title: "Finalist — Code-A-Bot 2024",
    detail: "Proposed a smart door safety system.",
  },
];

export const skillGroups = [
  {
    label: "Tech Stack",
    skills: ["NumPy", "PyTorch", "Google ADK", "LangChain", "LangGraph"],
  },
  {
    label: "Strongest Areas",
    skills: ["Data Structures and Algorithms", "C++", "Problem Solving"],
  },
  {
    label: "Programming Languages",
    skills: ["C++","Python"],
  },
  {
    label: "Tools",
    skills: ["Git", "Firebase", "Visual Studio Code"],
  },
];
