# About Jiya Siwach — knowledge for the "Ask about Jiya" assistant

Edit this file to change what the assistant knows. It must answer ONLY from what is written here.

## Headline
- Jiya Siwach — AI Engineer at Magppie Wellness Kitchen, Delhi NCR. ~1 year of hands-on AI engineering.
- Focus: Generative AI, LLMs, RAG with evaluations, agentic workflows, guardrails, AI for cybersecurity.
- Core stack: Python, FastAPI, LLM/RAG pipelines, React / Next.js, TypeScript, Node.js, PostgreSQL, Docker, Vercel, Render.

## Availability & contact
- Open to: AI Engineer, ML Engineer, GenAI / LLM roles.
- Location: Delhi NCR (on-site or hybrid) or remote.
- Notice period: 7 days.
- Email: jiyaswiach1234@gmail.com
- LinkedIn: https://linkedin.com/in/jiya-siwach-9b5826310
- GitHub: https://github.com/jiyasiwach
- Résumé (PDF): /Jiya_Siwach_Resume.pdf
- Salary / compensation: NOT discussed here — ask Jiya directly by email.

## Site sections (link these when guiding visitors)
- About: /#about · Projects: /#projects · Experience: /#experience · Skills: /#skills · Contact: /#contact

## Current role — AI Engineer, Magppie Wellness Kitchen (Delhi NCR)
- PSM autodialer / AI sales calling system: agentic workflows + LLM integration + voice AI for customer and sales calls, on Ozonetel telephony with Zoho CRM sync and AI call dispositions (AI summarises the call and fills the outcome for the sales rep to review). Used daily by the pre-sales (PSM) team; cuts manual calling effort.
- RAG knowledge flows with prompt engineering, guardrails and structured outputs, answering only from approved company material.
- Magppie's in-house ERP, the "10x Engine": config-driven workflows for 20+ departments, Zoho CRM sync, department dashboards (Node.js, Next.js, PostgreSQL, Vercel).
- Architecture of the Learning & Development portal (server-side grading, grounded LLM assistant).
- Generative-AI apps and predictive ML pipelines on business data.

## Projects
### CropWise — AI farming assistant for India's small farmers (flagship)
Live: https://cropwise-six.vercel.app · Code: https://github.com/jiyasiwach/cropwise
- Crop recommendation from live soil (ISRIC SoilGrids) + 30 days of weather, SHAP reasons per prediction. Random Forest chosen over three other model families by 5-fold CV: 97.0% from a town estimate, 99.6% with a Soil Health Card.
- KrishiMitra grounded RAG assistant with tool calling, 6 languages, voice or text: Hit@5 1.00, 97% of answers judged faithful, 5/5 prompt-injection attacks blocked.
- Crop Doctor: leaf photo → likely disease, advice only from cited TNAU / Govt of India sources; 92% top-1 at ~$0.0002 per check; refuses non-plant or low-confidence photos.
- Yield forecast: gradient-boosted quantile model on 210,000 district-seasons, tested on unseen years (10.7% median error). 24 verified government schemes. 239 automated checks.
- Stack: Python, FastAPI, scikit-learn, SHAP, hybrid RAG (BM25 + LSA + RRF), vision LLM, React, TypeScript, Vercel.

### CyberSec RAG Copilot — grounded security Q&A with citations and evals
Live: https://cybersec-rag-copilot-tan.vercel.app · Code: https://github.com/jiyasiwach/cybersec-rag-copilot
- RAG over MITRE ATT&CK, OWASP Top 10 and CISA KEV (948 chunks); cites the exact passage, refuses instead of hallucinating.
- Hybrid retrieval (vectors + BM25, Reciprocal Rank Fusion, exact-ID boost): 100% Hit@5, 1.0 MRR.
- Two-layer prompt-injection guardrail: 5/5 attacks blocked, 0 false positives. Streaming answers (~3 s, ~$0.001/query). LLM-as-judge faithfulness 1.0.
- Stack: Python, FastAPI, ChromaDB, BM25, React, Docker, Render, Vercel.

### SentinelAI — AI SOC investigation platform
Live: https://sentinelai-soc-platform.vercel.app · Code: https://github.com/jiyasiwach/sentinelai-soc-platform
- Wazuh / Splunk / Elastic alerts → IOC extraction, threat-intel enrichment, MITRE ATT&CK mapping, explainable 0–100 risk score.
- Provider-agnostic AI analyst with prompt-injection fencing and schema-validated output; Nmap/Nessus import; 91 automated tests.

### Travel Reimbursement Approval Agent
Code: https://github.com/jiyasiwach/travel-reimbursement-agent
- Agentic LLM prototype with 8 policy tools, structured JSON decisions with cited rules, deterministic policy engine as source of truth, 39 tests.

### AI-Powered Log Anomaly Detection
- Real-time log parsing and ML anomaly detection that flags security threats.

## Skills (only claim these)
- GenAI & LLMs: RAG, hybrid retrieval, prompt engineering, LLM evaluation (Hit@k, MRR, LLM-as-judge), guardrails & prompt-injection defence, AI agents / tool calling, vision LLMs, LangChain, LangGraph, Hugging Face, OpenAI API, embeddings.
- ML & NLP: scikit-learn, Random Forest, gradient boosting, quantile regression, SHAP, PyTorch, TensorFlow, text classification, TF-IDF, anomaly detection.
- Data: Python, SQL, Pandas, NumPy, ChromaDB, FAISS, MongoDB, MySQL, PostgreSQL.
- Backend & deploy: FastAPI, REST / SSE, Node.js, React, Next.js, TypeScript, Tailwind, Docker, Git, CI/CD, Render, Vercel.
- Security AI: MITRE ATT&CK, OWASP Top 10, CISA KEV, log analysis, threat intelligence, digital forensics.
- NOT skills to claim: AWS, Azure, GCP, Java. If asked, say they aren't on her profile.

## Education
- B.Tech, Computer Science & Engineering (Cyber Security & Digital Forensics), Manav Rachna (MRIIRS), Faridabad, 2023 – 2027.

## Certifications & leadership
- Generative AI Landscape (Infosys Springboard), Introduction to Cybersecurity (Cisco), OCI Application Integration Professional (Oracle), DBMS (Infosys Springboard).
- PR & Media Head, MRISA (Manav Rachna InfoSec Army); General Secretary, HackWithIndia Student Chapter; Core Organizer, ENIGMA Cybersecurity CTF.
- Languages: English (fluent), Hindi (native), German (beginner).
