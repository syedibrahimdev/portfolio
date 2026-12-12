// Every skill here is used in a project on this page.
const stackDomains = [
  {
    title: "Agents and voice",
    description: "Tool-calling agents, workflow automation and live voice integration.",
    technologies: [
      "CrewAI",
      "Google Gemini API",
      "n8n",
      "Tool calling",
      "Twilio",
      "Deepgram",
      "ElevenLabs",
      "WebSockets",
    ],
  },
  {
    title: "Retrieval",
    description: "Hybrid search and its evaluation, not just a vector store.",
    technologies: [
      "BM25 (rank-bm25)",
      "ChromaDB",
      "Supabase pgvector",
      "Reciprocal Rank Fusion",
      "Cross-encoder reranking",
      "Hit rate, MRR, NDCG",
    ],
  },
  {
    title: "Computer vision",
    description: "Fine-tuning and evaluating detectors on messy local data.",
    technologies: ["YOLOv8 (Ultralytics)", "OpenCV", "mAP evaluation", "Object tracking"],
  },
  {
    title: "Machine learning",
    description: "Baselines, time-based validation and leakage checks before any headline number.",
    technologies: [
      "XGBoost",
      "LightGBM",
      "scikit-learn",
      "SHAP",
      "Lasso and Ridge",
      "pandas and NumPy",
    ],
  },
  {
    title: "Backend and data",
    description: "Services, state, scheduling and tests.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "APScheduler",
      "Streamlit",
      "pytest",
      "Docker Compose (local services)",
    ],
  },
  {
    title: "Web",
    description: "This site, plus the AgentVoice dashboard that I co-built.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
];

export default function EngineeringStack() {
  return (
    <section id="stack" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-12">
          <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
            Skills
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text tracking-tight">
            Tools I have used in the projects above
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stackDomains.map((domain) => (
            <div key={domain.title} className="editorial-card rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg text-text">{domain.title}</h3>
                <p className="text-sm text-muted font-sans leading-relaxed">
                  {domain.description}
                </p>
              </div>
              <ul className="pt-3 border-t border-border flex flex-wrap gap-2">
                {domain.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="px-3 py-1 rounded bg-bg border border-border text-xs font-mono text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
