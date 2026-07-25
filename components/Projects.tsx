"use client";

import ProjectCard from "./ProjectCard";

const projectsData = [
  {
    id: "agentvoice-ai",
    number: "01",
    title: "AgentVoice AI — Multi-Agent Healthcare Voice Telephony Platform",
    category: "Voice AI & Multi-Agent Architecture",
    period: "2026",
    overview:
      "An autonomous AI outbound & inbound telephony platform for healthcare appointment reminders, rescheduling, and patient follow-ups. Built with a role-based multi-agent architecture (CrewAI), live WebSocket streaming, and hybrid RAG search.",
    problemStatement:
      "Healthcare appointment management requires real-time conversational voice handling, patient identity verification before sharing medical information, and zero-hallucination grounding for clinical scheduling policies. AgentVoice AI solves this by combining Twilio WebSockets, Deepgram Nova-3 ASR, ElevenLabs TTS, CrewAI multi-agent orchestration, and a hybrid BM25 + vector search retriever with cross-encoder reranking.",
    architectureHighlights: [
      "Real-time bi-directional audio streaming pipeline via Twilio WebSockets, Deepgram Nova-3 ASR, and ElevenLabs Neural TTS.",
      "CrewAI role-based agent router with RapidFuzz identity verification guardrails (≥ 70% match score required before disclosing records).",
      "Live session state management in Redis and persistent patient appointment history in PostgreSQL.",
      "Hybrid RAG Knowledge Engine combining BM25 sparse search and ChromaDB/FAISS dense embeddings via Reciprocal Rank Fusion & Cross-Encoder reranking."
    ],
    stack: [
      "Python",
      "FastAPI",
      "CrewAI",
      "Gemini Flash",
      "OpenRouter",
      "Redis",
      "PostgreSQL",
      "ChromaDB",
      "Deepgram Nova-3",
      "ElevenLabs",
      "Twilio API",
      "React"
    ],
    metrics: "Real-time Telephony Pipeline",
    featured: true,
  },
  {
    id: "support-resolver",
    number: "02",
    title: "AI Support Ticket Triage & RAG Auto-Resolver",
    category: "RAG & Agentic Workflow Automation",
    period: "2026",
    overview:
      "An end-to-end support ticket triage pipeline that automatically classifies incoming tickets, performs vector similarity search, and resolves customer issues with multi-stage fallback escalation.",
    problemStatement:
      "Automating support responses requires high confidence scores to prevent incorrect answers. The system implements a two-stage escalation pipeline (Pre-RAG urgency classifier vs. Post-RAG low-confidence fallback) and custom vector search via Supabase pgvector.",
    architectureHighlights: [
      "Two-stage escalation architecture separating urgent ticket routing from low-confidence RAG answers.",
      "Custom Supabase pgvector match_documents function for fast similarity search over knowledge bases.",
      "Automated resolution routing via Gmail API with human-in-the-loop fallback thresholds."
    ],
    stack: ["n8n Workflows", "Google Gemini 2.5 Flash", "Supabase pgvector", "PostgreSQL", "Gmail API"],
    metrics: "Two-Stage Escalation",
    repoUrl: "https://github.com/syedibrahimdev/AI-Support-Triage-RAG",
    featured: false,
  },
  {
    id: "churn-prediction",
    number: "03",
    title: "Customer Churn Prediction Engine",
    category: "Machine Learning & Microservices Infrastructure",
    period: "2026",
    overview:
      "A production-grade machine learning system trained on 7,043 telecom client profiles, deployed via a decoupled two-service architecture mirroring real ML microservices.",
    problemStatement:
      "Predicting telecom churn requires handling severe class imbalance and delivering interpretable predictions to operational teams. This system handles 26.5% class imbalance via scale_pos_weight tuning, attaches SHAP feature importance values to inference payloads, and separates FastAPI inference from Streamlit client UI.",
    architectureHighlights: [
      "Achieved 0.845 ROC-AUC benchmark while handling 26.5% class imbalance via scale_pos_weight tuning.",
      "SHAP model explainability layer highlighting key churn risk drivers for account managers.",
      "Decoupled microservice architecture: FastAPI inference engine separated from Streamlit client UI."
    ],
    stack: ["XGBoost", "SHAP", "FastAPI", "scikit-learn", "Streamlit", "Docker"],
    metrics: "0.845 ROC-AUC Benchmark",
    repoUrl: "https://github.com/syedibrahimdev/Customer-Churn-Prediction",
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="work" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
            Case Studies
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text tracking-tight">
            Selected Engineering Work
          </h2>
          <p className="mt-2 text-muted text-sm max-w-xl font-sans">
            Three systems designed for real-world production scale, deterministic execution, and clean architectural separation.
          </p>
        </div>

        {/* Featured Project */}
        <div className="mb-10">
          <ProjectCard {...projectsData[0]} />
        </div>

        {/* Secondary Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.slice(1).map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>

        {/* GitHub Repository Registry Button */}
        <div className="mt-14 pt-8 border-t border-border flex justify-center">
          <a
            href="https://github.com/syedibrahimdev"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-lg bg-surface hover:bg-surface-hover border border-border hover:border-border-hover text-text font-medium text-xs font-mono transition-colors inline-flex items-center gap-2"
          >
            Explore All Projects on GitHub
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}