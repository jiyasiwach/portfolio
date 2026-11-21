/** All portfolio content in one place — edit here, not in components. */
export const profile = {
  name: 'Jiya Siwach',
  roles: ['AI Engineer', 'GenAI & LLM Developer', 'RAG Systems Builder', 'AI for Cybersecurity'],
  tagline: 'I build AI systems that work in production — grounded, guardrailed and measured.',
  location: 'Delhi, India',
  email: 'jiyaswiach1234@gmail.com',
  linkedin: 'https://linkedin.com/in/jiya-siwach-9b5826310',
  github: 'https://github.com/jiyasiwach',
  resume: '/Jiya_Siwach_Resume.pdf',
};

export const about = [
  'AI Engineer at Magppie Wellness Kitchen (converted from intern in September 2026), where I design and ship Generative AI systems end to end: an AI-automated sales calling system (agentic workflows + voice AI), RAG knowledge flows with guardrails and structured outputs, the Learning & Development portal, and Magppie\'s in-house ERP, the "10x Engine".',
  'Final-year B.Tech in Computer Science (Cyber Security & Digital Forensics) at Manav Rachna, graduating June 2027. I care about AI that can be trusted: retrieval you can cite, guardrails you can test, and evals you can show.',
];

export const projects = [
  {
    title: 'CropWise — AI Farming Assistant',
    subtitle: "Crop advice, disease diagnosis, yield forecasts and schemes for India's small farmers — in 6 languages, by voice or text",
    live: 'https://cropwise-six.vercel.app',
    code: 'https://github.com/jiyasiwach/cropwise',
    image: '/cropwise.jpg',
    stack: ['Python', 'FastAPI', 'scikit-learn', 'SHAP', 'Hybrid RAG (BM25 + LSA + RRF)', 'Vision LLM', 'Gemini via OpenRouter', 'React', 'TypeScript', 'Tailwind', 'Vercel'],
    points: [
      'Crop recommendation from live soil (ISRIC SoilGrids) and 30 days of weather, with SHAP reasons per prediction. Random Forest chosen over three other model families by 5-fold CV: 97.0% from a town estimate, 99.6% with a Soil Health Card; an IsolationForest warns on unusual readings.',
      'KrishiMitra: a grounded RAG assistant with tool calling that cites every answer and translates Indic questions for retrieval. Hit@5 1.00, 97% of answers judged faithful to their sources, 5/5 prompt-injection attacks blocked.',
      'Crop Doctor: leaf photo → likely disease and advice quoted only from cited TNAU / Government of India sources; refuses non-plant or low-confidence photos. 92% top-1 at ~$0.0002 per check, with the known failure published.',
      'Yield forecast: gradient-boosted quantile model on 210,000 district-seasons of Government of India crop statistics, tested only on unseen years (10.7% median error vs 10.9% for last season). Plus 24 verified government schemes with live Agriculture Ministry updates.',
    ],
    metrics: [['97%', 'crop model (CV)'], ['1.00', 'Hit@5'], ['92%', 'Crop Doctor top-1'], ['239', 'automated checks']],
    embed: false,
  },
  {
    title: 'CyberSec RAG Copilot',
    subtitle: 'Grounded security Q&A with citations, guardrail and evals',
    live: 'https://cybersec-rag-copilot-tan.vercel.app',
    code: 'https://github.com/jiyasiwach/cybersec-rag-copilot',
    stack: ['Python', 'FastAPI', 'ChromaDB', 'BM25 / RRF', 'LLM via OpenRouter', 'React', 'TypeScript', 'Tailwind CSS', 'Docker', 'Render', 'Vercel'],
    points: [
      'Answers only from MITRE ATT&CK (706 techniques), OWASP Top 10 and CISA KEV — 948 indexed chunks — and cites the exact source passage for every claim; refuses instead of hallucinating.',
      'Hybrid retrieval: vector search + BM25 fused with Reciprocal Rank Fusion and an exact-ID boost. 100% Hit@5, 1.0 MRR on the test set (0.87 MRR for BM25 alone).',
      'Two-layer prompt-injection guardrail (weighted regex heuristics → LLM classifier), context delimited as data: 5/5 attacks blocked, 0 false positives.',
      'Streaming answers over SSE with latency, token and cost metrics (~3 s, ~$0.001/query); LLM-as-judge evals (faithfulness 1.0, citation accuracy 1.0).',
    ],
    metrics: [['100%', 'Hit@5'], ['1.0', 'MRR'], ['5/5', 'attacks blocked'], ['~$0.001', 'per query']],
    embed: true,
  },
  {
    title: 'SentinelAI — AI SOC Investigation Platform',
    subtitle: 'Turns raw Wazuh, Splunk and Elastic alerts into explainable, prioritised investigations',
    live: 'https://sentinelai-soc-platform.vercel.app',
    code: 'https://github.com/jiyasiwach/sentinelai-soc-platform',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Claude / OpenAI-compatible LLMs', 'React', 'Docker', 'GitHub Actions', 'Vercel'],
    points: [
      'Alerts go through IOC extraction, threat-intel enrichment, MITRE ATT&CK mapping (35 techniques, 12 tactics) and correlation to an explainable 0–100 risk score where every point carries a written reason.',
      'Provider-agnostic AI analyst (Claude, any OpenAI-compatible model, or a deterministic offline engine): untrusted log data is fenced against prompt injection and the output is schema-validated — the AI recommends, never executes.',
      'Vulnerability-assessment module imports Nmap XML and Nessus/OpenVAS findings to prioritise alerts by CVSS and asset criticality; 91 automated tests, RBAC, audit log and login throttling.',
    ],
    metrics: [['35', 'ATT&CK techniques'], ['0–100', 'explainable risk'], ['91', 'automated tests'], ['3', 'SIEM sources']],
    embed: false,
  },
  {
    title: 'Travel Reimbursement Approval Agent',
    subtitle: 'An agentic GenAI prototype that approves, trims, rejects or escalates expense claims against policy',
    code: 'https://github.com/jiyasiwach/travel-reimbursement-agent',
    stack: ['Python', 'LLM tool calling', 'Anthropic / OpenAI / OpenRouter', 'TF-IDF retrieval', 'pandas', 'Jupyter'],
    points: [
      'Retrieves the relevant policy rules, calls eight policy tools (receipts, per-diem caps, approval tiers, late submission) and returns structured JSON with cited rule ids.',
      'A deterministic policy engine is the source of truth for every amount; LLM output is schema-validated and reconciled, and anything uncertain goes to Manual Review instead of a forced decision.',
      'Audit trail of retrieved context and tools used, a results dashboard, prompt-injection handling and 39 automated tests.',
    ],
    metrics: [['8', 'policy tools'], ['4', 'decision types'], ['39', 'tests passing'], ['JSON', 'structured output']],
    embed: false,
  },
  {
    title: 'AI-Powered Log Anomaly Detection',
    subtitle: 'Real-time log analysis for security threats',
    stack: ['Python', 'Machine Learning', 'Cybersecurity AI'],
    points: ['Parses system logs in real time, detects behavioural deviations and flags security threats with visual alerts.'],
    metrics: [] as [string, string][],
    embed: false,
  },
];

export const experience = [
  { role: 'AI Engineer', org: 'Magppie Wellness Kitchen · Delhi NCR', dates: 'Sep 2026 – Present',
    points: ['Building Magppie\'s in-house ERP, the "10x Engine": config-driven workflows for 20+ departments, Zoho CRM sync, a sales autodialer on Ozonetel with AI call dispositions, and department dashboards (Node.js, Next.js, PostgreSQL, Vercel).',
      'AI-automated sales calling system — agentic workflows, LLM integration and voice AI — used daily by the sales team.',
      'RAG knowledge flows with prompt engineering, guardrails and structured outputs that answer only from approved company material.',
      'Architecture of the Learning & Development portal for Magppie and Sunrooof: server-side grading and a grounded LLM assistant.'] },
  { role: 'AI Intern (paid)', org: 'Magppie Wellness Kitchen · Delhi NCR', dates: 'Jun – Sep 2026',
    points: ['Built prompt and RAG workflows for the AI calling system and the L&D portal; converted to a full-time AI Engineer.'] },
  { role: 'Data Science & Analyst Intern', org: 'ShadowFox', dates: 'Jul 2025 – Jun 2026',
    points: ['Predictive analytics on engineering datasets (Python, Pandas, Scikit-learn); Exceptional Performance honors.'] },
  { role: 'Intern – Forensic & Cyber Laws', org: 'Delhi Police', dates: 'May – Jun 2026',
    points: ['Cybersecurity frameworks and digital-forensics workflows; data integrity and digital-evidence protocols.'] },
  { role: 'Full Stack Developer Intern', org: 'TechnoHacks Online', dates: 'Jun – Jul 2025',
    points: ['React.js dashboard on the OpenWeather REST API with optimized real-time rendering.'] },
];

export const skills: [string, string[]][] = [
  ['Generative AI & LLMs', ['RAG', 'Hybrid retrieval', 'Prompt engineering', 'LLM evaluation', 'Guardrails', 'Prompt-injection defense', 'AI agents', 'Tool calling', 'LangChain', 'LangGraph', 'Hugging Face', 'OpenAI API', 'Embeddings']],
  ['Machine Learning & NLP', ['Scikit-learn', 'Random Forest', 'Gradient boosting', 'Quantile regression', 'SHAP explainability', 'Vision LLMs', 'PyTorch', 'TensorFlow', 'Text classification', 'TF-IDF', 'Feature engineering', 'Anomaly detection']],
  ['Data & Vector Stores', ['Python', 'SQL', 'Pandas', 'NumPy', 'ChromaDB', 'FAISS', 'MongoDB', 'MySQL', 'Oracle']],
  ['Backend & Deployment', ['FastAPI', 'REST / SSE', 'Node.js', 'React', 'TypeScript', 'Tailwind CSS', 'Docker', 'CI/CD', 'Render', 'Vercel', 'AWS (basics)', 'OCI']],
  ['Security AI', ['MITRE ATT&CK', 'OWASP Top 10', 'CISA KEV', 'Log analysis', 'Threat intelligence', 'Digital forensics', 'VAPT basics']],
];

export const certifications = [
  'Generative AI Landscape — Infosys Springboard (2025)', 'Introduction to Cybersecurity — Cisco Networking Academy (2026)',
  'OCI Application Integration Professional — Oracle (2025)', 'Database Management Systems — Infosys Springboard (2025)',
  'Network Topologies & Technologies — Skillsoft (2025)', 'Product & Brand Management — NPTEL (2025)',
];

export const leadership = [
  'PR & Media Head, MRISA – Manav Rachna InfoSec Army (2024 – present)', 'General Secretary, HackWithIndia Student Chapter',
  'Student Ambassador, SET CSE Specialization, Manav Rachna (2025 – present)', 'Core Organizer, ENIGMA Cybersecurity CTF & Learn IT Tour 2025',
];

/** Tags for the 3D skills sphere. */
export const sphereTags = ['RAG', 'LLMs', 'AI Agents', 'LangGraph', 'LangChain', 'Prompt Engineering', 'LLM Evals', 'Guardrails', 'Tool Calling', 'Python', 'FastAPI', 'PyTorch', 'scikit-learn', 'SHAP', 'ChromaDB', 'FAISS', 'Embeddings', 'Vision LLMs', 'NLP', 'SQL', 'Docker', 'React', 'Next.js', 'TypeScript', 'MITRE ATT&CK', 'OWASP', 'Prompt-injection defence', 'Claude', 'OpenAI', 'Gemini'];
