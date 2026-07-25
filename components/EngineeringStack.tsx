"use client";

const stackDomains = [
  {
    title: "Voice AI & Multi-Agent Frameworks",
    description: "Real-time streaming audio protocols, intent routing, and role-based agent orchestration.",
    technologies: [
      "CrewAI Multi-Agent",
      "Deepgram Nova-3 ASR",
      "ElevenLabs Neural TTS",
      "Twilio Media Streams",
      "FastAPI WebSockets",
      "Google Gemini 2.5 Flash",
      "OpenRouter Layer"
    ]
  },
  {
    title: "RAG & Vector Search Infrastructure",
    description: "Hybrid search retrievers, dense vector indexes, and reranking pipelines for grounded answers.",
    technologies: [
      "ChromaDB & FAISS",
      "Sentence-Transformers",
      "Supabase pgvector",
      "BM25 Sparse Search",
      "Reciprocal Rank Fusion (RRF)",
      "Cross-Encoder Reranking",
      "RapidFuzz Matching"
    ]
  },
  {
    title: "Machine Learning & Analytics",
    description: "Supervised classification, class imbalance tuning, and model explainability frameworks.",
    technologies: [
      "XGBoost Classifier",
      "SHAP Explainability",
      "scikit-learn Pipelines",
      "LightGBM",
      "Feature Engineering",
      "Pandas & NumPy"
    ]
  },
  {
    title: "Backend & Data Infrastructure",
    description: "Microservice decoupling, persistent data stores, session state caching, and frontend UI.",
    technologies: [
      "Python 3.11+",
      "FastAPI REST Backend",
      "PostgreSQL",
      "Redis Session Store",
      "Docker Containers",
      "React Analytics UI",
      "n8n Automation"
    ]
  }
];

export default function EngineeringStack() {
  return (
    <section id="stack" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
            Technical Stack
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text tracking-tight">
            Engineering Stack & Core Technologies
          </h2>
          <p className="mt-2 text-muted text-sm max-w-xl font-sans">
            Specialized frameworks, databases, and microservice tooling used across voice AI, RAG, and ML systems.
          </p>
        </div>

        {/* 4-Domain Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stackDomains.map((domain, idx) => (
            <div key={idx} className="editorial-card rounded-xl p-6 md:p-8 space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono text-accent">0{idx + 1} // Domain</span>
                <h3 className="font-display font-bold text-xl text-text">
                  {domain.title}
                </h3>
              </div>
              
              <p className="text-xs text-muted font-sans leading-relaxed">
                {domain.description}
              </p>

              <div className="pt-3 border-t border-border flex flex-wrap gap-2">
                {domain.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded bg-bg border border-border text-xs font-mono text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
