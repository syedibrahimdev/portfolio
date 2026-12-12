import ProjectCard, { type ProjectProps } from "./ProjectCard";

const GH = "https://github.com/syedibrahimdev";

// Every number below comes from code, notebook output or evaluation runs.
const projects: ProjectProps[] = [
  {
    id: "agentvoice-ai",
    number: "01",
    title: "AgentVoice AI: healthcare outbound voice agents",
    category: "Voice AI, retrieval, agents",
    status: "Final-year project, team of 3, in progress",
    overview:
      "An outbound calling platform for healthcare: appointment reminders, rescheduling and follow-ups, with caller identity checks before any details are shared.",
    role:
      "Backend developer and QA lead. I built the hybrid retrieval layer, Redis sessions and identity verification, the call scheduler and the post-call QA agent, and wrote most of the tests. The agents and PostgreSQL layer were co-designed with my team lead, and the dashboard with a teammate. I did not build the voice layer; I tested it daily and fixed bugs in it.",
    stats: [
      { label: "Top-1 hit rate", value: "0.55 → 0.81" },
      { label: "MRR", value: "0.71 → 0.85" },
      { label: "Rerank latency", value: "~1.5 s" },
      { label: "Tests", value: "56 (pytest)" },
    ],
    highlights: [
      "Retrieval: BM25 and ChromaDB fused with Reciprocal Rank Fusion, then a cross-encoder reranker. Hit rate and MRR above compare dense-only against the full pipeline.",
      "A calibrated rule skips the reranker when BM25 and dense results agree, because ~1.5 s is a lot of silence in a live call. Threshold calibrated on 29 labeled queries.",
      "Redis session state with a 2-hour TTL; identity check with RapidFuzz (partial ratio ≥ 85, up to 3 attempts).",
      "APScheduler dispatch: at most 3 concurrent calls, dialing only 9 AM to 8 PM PKT. A post-call QA agent scores every finished call in a background thread.",
    ],
    limits:
      "Fusion alone did not beat dense search (0.55 vs 0.55); the gain came from the reranker. Hit rate means the top result contained a relevant chunk, judged by an LLM. Inbound calls and Urdu mode are not part of my work. The repository is a team repo and is not public.",
    stack: [
      "Python",
      "FastAPI",
      "CrewAI",
      "Gemini via OpenRouter",
      "ChromaDB",
      "Redis",
      "PostgreSQL",
      "APScheduler",
      "Twilio",
      "Deepgram Nova-3",
      "ElevenLabs",
      "React",
      "Docker Compose (local)",
    ],
    featured: true,
  },
  {
    id: "vehicle-detection",
    number: "02",
    title: "Vehicle detection, tracking and counting",
    category: "Computer vision",
    status: "Complete, 23/23 tests pass",
    overview:
      "YOLOv8s fine-tuned on a 1,031-image traffic dataset that includes rickshaws, with tracking and line counting on video.",
    stats: [
      { label: "mAP50", value: "0.734" },
      { label: "mAP50-95", value: "0.432" },
      { label: "Motorcycle recall", value: "0.17 → 0.72" },
      { label: "Inference", value: "14.2 ms/img" },
    ],
    highlights: [
      "Scored on 99 held-out images (2,220 boxes). Motorcycle recall rose from 0.17 with the COCO-pretrained model; rickshaw, a new class, reached 0.89 recall.",
      "Compared 4 training configurations: 960 px instead of 640 px raised validation mAP50-95 from 0.388 to 0.424 (T4 GPU).",
      "Cleaned the data first: fixed 159 label files that mixed polygon and box annotations and removed 41 images leaking across splits.",
    ],
    limits:
      "Vehicle counts were never checked against a hand count, so counting accuracy is not claimed. Truck recall is weak (0.21) because of few training examples.",
    stack: ["Python", "YOLOv8", "OpenCV", "pytest"],
    repoUrl: `${GH}/Vehicle-Detection-Tracking-Counting`,
  },
  {
    id: "nova",
    number: "03",
    title: "Nova: personal-assistant agent",
    category: "Tool calling, automation",
    status: "27 tests",
    overview:
      "An n8n and Gemini agent with a Streamlit chat interface that works across Gmail, Calendar, Tasks, Docs, Sheets and web search.",
    stats: [
      { label: "Tools", value: "17" },
      { label: "Integrations", value: "6" },
      { label: "Tests", value: "27" },
      { label: "Memory window", value: "15 msgs" },
    ],
    highlights: [
      "A pytest suite lints the exported workflow. It caught 4 tools the prompt named but could not call and 1 tool that was never connected.",
      "Fixed conversation memory that was shared by every user; it is now keyed per browser session.",
      "Added header-token authentication on the webhook.",
    ],
    limits:
      "Email sending is confirmed only by the prompt, not by a workflow-level approval step. I would add a hard approval node before any send.",
    stack: ["n8n", "Google Gemini", "Streamlit", "Google Workspace APIs", "pytest"],
    repoUrl: `${GH}/nova-assistant`,
  },
  {
    id: "urdu-pdf",
    number: "04",
    title: "Urdu PDF summarizer and Q&A",
    category: "Retrieval, Urdu NLP",
    status: "13 tests",
    overview:
      "A Streamlit and Gemini app that summarizes Urdu PDFs and answers questions about them, with OCR for scanned files.",
    stats: [
      { label: "Whole-doc budget", value: "15,000 words" },
      { label: "Chunk size", value: "400 words" },
      { label: "Overlap", value: "50 words" },
      { label: "Tests", value: "13" },
    ],
    highlights: [
      "Sends the whole document to Gemini when it fits the word budget; otherwise retrieves the best chunks with BM25 inside a 4,000-word budget.",
      "Urdu search normalization unifies Arabic and Urdu letter variants and strips diacritics, so questions match however the PDF encodes letters.",
      "Fixed Q&A that only saw the first 3,000 words, and fixed unsafe raw-HTML rendering of model output, with regression tests for both.",
    ],
    limits:
      "No accuracy number yet. An evaluation script exists but has not been run on a set of real Urdu PDFs.",
    stack: ["Python", "Streamlit", "Gemini", "pdfplumber", "rank-bm25", "Tesseract OCR", "pytest"],
    repoUrl: `${GH}/Urdu-PDF-Summarizer-Q-A-Chatbot`,
  },
  {
    id: "churn",
    number: "05",
    title: "Customer churn prediction",
    category: "Machine learning, serving",
    status: "8 tests on shared preprocessing",
    overview:
      "XGBoost churn model on 7,043 telecom customers, served by a FastAPI service with a separate Streamlit client.",
    stats: [
      { label: "ROC-AUC", value: "0.845" },
      { label: "Recall", value: "0.82" },
      { label: "Top-10% lift", value: "2.8×" },
      { label: "Churn rate", value: "26.5%" },
    ],
    highlights: [
      "The riskiest 10% of customers hold 27.8% of all churners; the top 20% hold 49.2%.",
      "Found and fixed train/serve skew: the notebook and the API encoded binary features differently, changing 29 of 1,409 test predictions. Encoding now lives in one shared module with tests.",
      "Class imbalance handled with scale_pos_weight (2.77).",
    ],
    limits:
      "Logistic regression is nearly as good (ROC-AUC 0.842), so the case for XGBoost here is modest.",
    stack: ["Python", "XGBoost", "scikit-learn", "SHAP", "FastAPI", "Streamlit", "pytest"],
    repoUrl: `${GH}/Customer-Churn-Prediction`,
  },
  {
    id: "solarize",
    number: "06",
    title: "Solarize-Karachi: solar energy estimation",
    category: "Machine learning, validation",
    status: "Time-based evaluation",
    overview:
      "Estimates daily solar energy for 14 Karachi towns from 56,252 rows of 2011 to 2021 weather data.",
    stats: [
      { label: "Test R²", value: "0.850" },
      { label: "MAE", value: "1.04 MJ/m²" },
      { label: "RMSE vs baseline", value: "−33%" },
      { label: "Test year", value: "2021" },
    ],
    highlights: [
      "Train 2011 to 2018, validate 2019 to 2020, test 2021. The 33% is against a day-of-year average baseline.",
      "Found and fixed two leaks: cross-validation that split by town instead of time, and a feature scaled with each split's own maximum.",
      "Chose XGBoost on validation, not test. LightGBM scored slightly higher on test, and switching would be cherry-picking.",
    ],
    limits:
      "This is estimation from same-day weather, not forecasting. All 14 towns share the same weather sources, so the data cannot measure differences between towns.",
    stack: ["Python", "pandas", "XGBoost", "LightGBM", "SHAP", "Streamlit"],
    repoUrl: `${GH}/Solarize-Karachi`,
  },
  {
    id: "house-price",
    number: "07",
    title: "Dream House Price Predictor",
    category: "Machine learning, explainability",
    status: "12 tests",
    overview:
      "Price model on 1,458 Ames, Iowa house sales with a Streamlit app that explains each estimate.",
    stats: [
      { label: "Test R²", value: "0.932" },
      { label: "RMSE", value: "$19,335" },
      { label: "MAPE", value: "8.4%" },
      { label: "Baseline MAPE", value: "34.9%" },
    ],
    highlights: [
      "Scored on a 292-house test set against a mean-price baseline.",
      "Fixed a notebook that compared dollars with log predictions, a SHAP panel that always crashed, and a training script that overwrote the evaluated model.",
      "Top drivers by mean SHAP contribution: overall quality, living area, bathrooms, house age, basement area.",
    ],
    limits:
      "Lasso is essentially tied with tuned XGBoost (MAPE 8.7%), so a simple linear model would do almost as well.",
    stack: ["Python", "scikit-learn", "XGBoost", "SHAP", "Streamlit", "pytest"],
    repoUrl: `${GH}/Dream-House-Price-Predictor`,
  },
  {
    id: "support-triage",
    number: "08",
    title: "AI support ticket triage with RAG",
    category: "Automation, retrieval",
    status: "Working build, not yet evaluated",
    overview:
      "Two n8n workflows that poll Gmail, classify each ticket with Gemini and answer from a small knowledge base, escalating to a human when unsure.",
    stats: [
      { label: "Workflows", value: "2" },
      { label: "Nodes", value: "23" },
      { label: "Classes", value: "4 / 4 / 3" },
      { label: "Knowledge base", value: "10 chunks" },
    ],
    highlights: [
      "Classifies intent (4 classes), sentiment (4) and priority (3). Urgent tickets go to a human before RAG; low-confidence answers go after.",
      "Top-3 retrieval through a custom Supabase pgvector search function. Ingestion (7 nodes) is separate from triage (16 nodes).",
      "Every ticket logs 6 fields to Google Sheets.",
    ],
    limits:
      "No accuracy figure exists yet. With 3,072-dimension embeddings pgvector cannot index the vectors, so search is a sequential scan: fine at 10 chunks, not at 100,000.",
    stack: ["n8n", "Google Gemini", "Supabase pgvector", "Gmail API", "Google Sheets"],
    repoUrl: `${GH}/AI-Support-Triage-RAG`,
  },
];

export default function Projects() {
  const [featured, ...rest] = projects;
  return (
    <section id="work" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-12">
          <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
            Selected work
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text tracking-tight">
            Projects, with the numbers and the limits
          </h2>
          <p className="mt-3 text-muted text-base max-w-2xl font-sans">
            Each project shows what was measured, against what baseline, and what it does not
            prove.
          </p>
        </div>

        <div className="mb-8">
          <ProjectCard {...featured} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {rest.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-border flex justify-center">
          <a
            href={GH}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-lg bg-surface hover:bg-surface-hover border border-border hover:border-border-hover text-text font-medium text-sm font-mono transition-colors inline-flex items-center gap-2"
          >
            All repositories on GitHub
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
