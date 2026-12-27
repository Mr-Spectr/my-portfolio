export const PORTFOLIO_DATA = {
  profile: {
    name: "Abhay Rawat",
    title: "Information Science & Engineering Student",
    institution: "Nitte Meenakshi Institute of Technology · IIT Madras",
    tagline: "Building practical machine-learning, agentic AI, analytics, and mobile systems—from leakage-safe prediction pipelines to secure knowledge agents.",
    avatar: "abhay-avatar.jpg",
    coverBadge: "Open to AI/ML, software engineering & data opportunities",
    email: "workwithabhay3006@gmail.com",
    phone: "+91 7411202198",
    location: "Bengaluru, India",
    credly: "https://www.credly.com/users/abhay-rawat.d65578c3/badges/credly",
    github: "https://github.com/Mr-Spectr",
    linkedin: "https://www.linkedin.com/in/abhay-rawat-790b24288/",
    bio: "Abhay Rawat is pursuing a B.E. in Information Science and Engineering at Nitte Meenakshi Institute of Technology (CGPA 8.2) and a Diploma in Data Science at IIT Madras. His work spans machine learning, secure retrieval systems, analytics, backend APIs, and Flutter applications."
  },
  metrics: [
    { label: "CGPA (NMIT)", value: "8.2 / 10", change: "B.E. Information Science & Engg", icon: "Award" },
    { label: "IIT Madras", value: "Diploma", change: "Data Science", icon: "BookOpen" },
    { label: "Kaggle Challenge", value: "Top 17%", change: "Equipment Price Prediction", icon: "Star" },
    { label: "Best RMSLE", value: "0.19450", change: "Competition result", icon: "Quote" },
    { label: "Projects", value: "5", change: "AI, data, analytics & mobile", icon: "FileText" }
  ],
  researchDomains: [
    { id: "agentic-ai", title: "Agentic AI & RAG", desc: "Building retrieval-augmented knowledge workflows with FastAPI, MySQL, Docker, Groq API, and role-based access control.", icon: "Cpu", papersCount: 3, status: "AI Systems" },
    { id: "machine-learning", title: "Machine Learning & Prediction", desc: "Developing leakage-safe regression workflows with feature engineering, validation, LightGBM, and Extra Trees ensembles.", icon: "Zap", papersCount: 2, status: "Machine Learning" },
    { id: "analytics", title: "Data & Business Analytics", desc: "Turning financial data into decision support with predictive modeling, REST APIs, and automated analysis workflows.", icon: "Network", papersCount: 2, status: "Data Systems" },
    { id: "mobile", title: "Mobile Application Development", desc: "Creating Flutter applications with Firebase Authentication, Firestore synchronization, and modular state management.", icon: "Bot", papersCount: 1, status: "Mobile Engineering" }
  ],
  graphData: {
    nodes: [
      { id: "AgenticAI", label: "Agentic AI & RAG", group: 1, size: 28, val: "Enterprise Knowledge Agent" },
      { id: "FastAPI", label: "FastAPI & APIs", group: 1, size: 24, val: "Backend services" },
      { id: "ML", label: "ML Regression", group: 2, size: 27, val: "Top 17% Kaggle" },
      { id: "LightGBM", label: "LightGBM Ensemble", group: 2, size: 22, val: "0.19450 RMSLE" },
      { id: "Analytics", label: "MACRA Analytics", group: 2, size: 22, val: "Financial insights" },
      { id: "Flutter", label: "Flutter & Dart", group: 3, size: 24, val: "FlutChat" },
      { id: "Firebase", label: "Firebase", group: 3, size: 20, val: "Auth & Firestore" },
      { id: "Docker", label: "Docker & MySQL", group: 1, size: 21, val: "Containerized systems" }
    ],
    links: [
      { source: "AgenticAI", target: "FastAPI", label: "REST services" }, { source: "AgenticAI", target: "Docker", label: "Deployment" },
      { source: "FastAPI", target: "Analytics", label: "Data APIs" }, { source: "ML", target: "LightGBM", label: "Ensemble model" },
      { source: "ML", target: "Analytics", label: "Predictive insights" }, { source: "Flutter", target: "Firebase", label: "Real-time sync" },
      { source: "Flutter", target: "FastAPI", label: "API consumption" }
    ]
  },
  publications: [
    { id: "pub-1", title: "Moodle AI Academic Assistant", authors: ["Abhay Rawat"], venue: "Open-source engineering project (GitHub)", year: 2025, type: "Project", category: "Agentic AI", isHighlighted: true, award: "34/34 routing tests", abstract: "Built a role-aware academic assistant for natural-language retrieval of academic records using FastAPI, MySQL, and Groq API. Implemented LLM-assisted routing across 11 query categories and session-based access control.", pdfUrl: "https://github.com/Mr-Spectr/Enterprise-Knowledge-Agent-AgenticAI-", codeUrl: "https://github.com/Mr-Spectr/Enterprise-Knowledge-Agent-AgenticAI-", bibtex: `@software{rawat2025moodle,\n  title={Moodle AI Academic Assistant},\n  author={Rawat, Abhay},\n  url={https://github.com/Mr-Spectr/Enterprise-Knowledge-Agent-AgenticAI-},\n  year={2025}\n}` },
    { id: "pub-5", title: "Multi-Source Data Intelligence & Search Pipeline", authors: ["Abhay Rawat"], venue: "Data engineering project (GitHub)", year: 2026, type: "Project", category: "Data Engineering", isHighlighted: true, abstract: "Built ingestion pipelines for websites, REST APIs, PDFs, CSV, and JSON. Normalized and stored records for full-text search using FastAPI, PostgreSQL, RabbitMQ, and OpenSearch.", pdfUrl: "https://github.com/Mr-Spectr/Multi-Source-Data-Intelligence-Search-Pipeline", codeUrl: "https://github.com/Mr-Spectr/Multi-Source-Data-Intelligence-Search-Pipeline", bibtex: `@software{rawat2026pipeline,\n  title={Multi-Source Data Intelligence and Search Pipeline},\n  author={Rawat, Abhay},\n  url={https://github.com/Mr-Spectr/Multi-Source-Data-Intelligence-Search-Pipeline},\n  year={2026}\n}` },
    { id: "pub-2", title: "Heavy Equipment Price Prediction", authors: ["Abhay Rawat"], venue: "Kaggle Equipment Selling Price Prediction Challenge", year: 2026, type: "Machine Learning Project", category: "Machine Learning", isHighlighted: true, award: "Top 17% · 0.19450 RMSLE", abstract: "Built an end-to-end regression pipeline with leakage-safe preprocessing, feature engineering, validation, model training, and automated submission generation. A 70% LightGBM and 30% Extra Trees ensemble achieved 0.20018 holdout RMSLE using temporal, machine-age, utilization, and equipment-specification features.", pdfUrl: "https://github.com/Mr-Spectr/heavy-equipment-selling-price-prediction", codeUrl: "https://github.com/Mr-Spectr/heavy-equipment-selling-price-prediction", demoUrl: "https://github.com/Mr-Spectr/heavy-equipment-selling-price-prediction", bibtex: `@software{rawat2026equipment,\n  title={Heavy Equipment Price Prediction},\n  author={Rawat, Abhay},\n  url={https://github.com/Mr-Spectr/heavy-equipment-selling-price-prediction},\n  year={2026}\n}` },
    { id: "pub-3", title: "MACRA: Business Analytics & Decision Support Platform", authors: ["Abhay Rawat"], venue: "Financial analytics project (GitHub)", year: 2025, type: "Project", category: "Data Analytics", isHighlighted: false, abstract: "Built a data-driven analytics platform that processes financial datasets and generates insights through predictive modeling and automated analysis. The platform analyzes P/E and P/B ratios, dividend yield, and market capitalization, with REST APIs supporting data ingestion and model inference.", pdfUrl: "https://github.com/Mr-Spectr/MACRA", codeUrl: "https://github.com/Mr-Spectr/MACRA", demoUrl: "https://github.com/Mr-Spectr/MACRA", bibtex: `@software{rawat2025macra,\n  title={MACRA: Business Analytics and Decision Support Platform},\n  author={Rawat, Abhay},\n  url={https://github.com/Mr-Spectr/MACRA},\n  year={2025}\n}` },
    { id: "pub-4", title: "FlutChat: Real-Time Chat Application", authors: ["Abhay Rawat"], venue: "Flutter application project (GitHub)", year: 2025, type: "Mobile Project", category: "Flutter Mobile", isHighlighted: false, abstract: "Built a real-time chat application with Firebase Authentication and Firestore synchronization for cloud-based messaging. Designed and refined a modular architecture and state-management workflows to improve maintainability, responsiveness, and performance.", pdfUrl: "https://github.com/Mr-Spectr/FlutChat", codeUrl: "https://github.com/Mr-Spectr/FlutChat", demoUrl: "https://github.com/Mr-Spectr/FlutChat", bibtex: `@software{rawat2025flutchat,\n  title={FlutChat: Real-Time Chat Application},\n  author={Rawat, Abhay},\n  url={https://github.com/Mr-Spectr/FlutChat},\n  year={2025}\n}` }
  ],
  projects: [
    { id: "proj-1", title: "Moodle AI Academic Assistant", category: "Agentic AI / Academic Tools", tagline: "Role-aware academic assistant using FastAPI, MySQL and LLM-assisted routing for natural-language access to academic records.", tags: ["Python", "FastAPI", "MySQL", "Groq API", "LLMs"], githubUrl: "https://github.com/Mr-Spectr/Enterprise-Knowledge-Agent-AgenticAI-", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80", featured: true, stats: { Routing: "11 categories", Tests: "34/34" } },
    { id: "proj-5", title: "Multi-Source Data Intelligence & Search Pipeline", category: "Data Engineering / Search", tagline: "Ingestion, normalization and full-text search across websites, APIs, PDFs, CSV and JSON.", tags: ["Python", "FastAPI", "PostgreSQL", "RabbitMQ", "OpenSearch", "Docker"], githubUrl: "https://github.com/Mr-Spectr/Multi-Source-Data-Intelligence-Search-Pipeline", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80", featured: true, stats: { Sources: "Web, APIs & files", Search: "OpenSearch" } },
    { id: "proj-2", title: "Heavy Equipment Price Prediction", category: "Machine Learning / Kaggle", tagline: "Leakage-safe regression pipeline and LightGBM-Extra Trees ensemble for predicting heavy-equipment selling prices.", stars: "Top 17%", forks: "0.19450 RMSLE", tags: ["Python", "Pandas", "scikit-learn", "LightGBM", "Extra Trees", "Kaggle"], githubUrl: "https://github.com/Mr-Spectr/heavy-equipment-selling-price-prediction", demoUrl: "https://github.com/Mr-Spectr/heavy-equipment-selling-price-prediction", image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80", featured: true, stats: { Competition: "Top 17%", Ensemble: "70% LGBM / 30% ET" } },
    { id: "proj-3", title: "MACRA — Analytics & Decision Support", category: "Financial Data Analytics", tagline: "Business analytics platform for investment insights from financial metrics, predictive modeling, REST APIs, and automated workflows.", stars: "Open Source", forks: "Active", tags: ["Python", "JavaScript", "scikit-learn", "SQL", "REST APIs"], githubUrl: "https://github.com/Mr-Spectr/MACRA", demoUrl: "https://github.com/Mr-Spectr/MACRA", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80", featured: false, stats: { Metrics: "P/E · P/B · Yield", Model: "Predictive ML" } },
    { id: "proj-4", title: "FlutChat — Real-Time Chat App", category: "Flutter & Firebase", tagline: "Real-time cloud messaging with Firebase Authentication, Firestore synchronization, and a maintainable modular architecture.", stars: "Open Source", forks: "Active", tags: ["Flutter", "Dart", "Firebase", "Firestore", "State Management"], githubUrl: "https://github.com/Mr-Spectr/FlutChat", demoUrl: "https://github.com/Mr-Spectr/FlutChat", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80", featured: false, stats: { Sync: "Firestore", Auth: "Firebase" } }
  ],
  timeline: [
    { period: "Nov 2026", role: "AI/ML & Python Backend Intern", institution: "Rivyn", details: "Contributed to a local-first log intelligence application, improving upload reliability, file validation, UI state handling and regression coverage through GitHub issues and pull requests.", type: "Experience", badge: "Internship" },
    { period: "Aug 2023 - Jul 2027 (Expected)", role: "Bachelor of Engineering in Information Science and Engineering", institution: "Nitte Meenakshi Institute of Technology, Bengaluru", details: "CGPA: 8.2 / 10.0. Core coursework includes DSA, OOP, DBMS, Operating Systems, and Computer Networks.", type: "Education", badge: "CGPA 8.2" },
    { period: "May 2024 - Jan 2027 (Expected)", role: "Diploma in Data Science", institution: "Indian Institute of Technology Madras", details: "Focused on data science foundations, algorithmic thinking, Python, machine learning, NLP, and deep learning.", type: "Education", badge: "IIT Madras" },
    { period: "Jun 2026 - Aug 2026", role: "Machine Learning Project - Heavy Equipment Price Prediction", institution: "Kaggle Equipment Selling Price Prediction Challenge", details: "Placed in the top 17% with a 0.19450 RMSLE competition result; built a validated LightGBM and Extra Trees ensemble.", type: "Project", badge: "Top 17%" },
    { period: "Dec 2025 - Present", role: "Agentic AI & Backend Engineer", institution: "Enterprise Knowledge Agent", details: "Built FastAPI services, RAG workflows, RBAC, n8n automation, and report-generation modules with MySQL and Docker.", type: "Project", badge: "Agentic AI" }
  ],
  awards: [
    { year: "2026", title: "Kaggle Equipment Price Prediction - Top 17%", organization: "Kaggle", description: "Achieved a 0.19450 RMSLE competition result with a leakage-safe regression pipeline and blended ensemble." },
    { year: "2025", title: "Amazon ML Challenge - Top 15%", organization: "Amazon India", description: "Placed in the top 15% in a structured machine-learning model-building challenge." },
    { year: "2025", title: "Code Cadets Hackathon (IISc) - Top 5%", organization: "Indian Institute of Science (IISc), Bengaluru", description: "Placed in the top 5% among 500+ participants in a competitive software engineering hackathon." },
    { year: "2025", title: "Smart India Hackathon 2025 Representative", organization: "Institute Representative", description: "College-level qualified and selected as an institute representative." }
  ],
  teaching: [
    { code: "DATA", title: "IIT Madras Data Science Foundations", term: "May 2024 - Jan 2027", role: "Diploma Student", level: "Data Science", syllabusUrl: "https://www.credly.com/users/abhay-rawat.d65578c3/badges/credly" },
    { code: "AT", title: "Algorithmic Thinking", term: "Rice University", role: "Certified Learner", level: "Computer Science", syllabusUrl: "https://www.credly.com/users/abhay-rawat.d65578c3/badges/credly" },
    { code: "ML", title: "Python, AI/MLOps, NLP & Deep Learning", term: "Technical Training", role: "Learner", level: "AI & Data", syllabusUrl: "https://www.credly.com/users/abhay-rawat.d65578c3/badges/credly" }
  ]
};
