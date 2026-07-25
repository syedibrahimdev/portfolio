"use client";

import { useState } from "react";

interface NodeSpec {
  id: string;
  stepNumber: string;
  title: string;
  category: string;
  tag: string;
  technologies: string[];
  description: string;
  architectureDetails: string;
}

const architectureNodes: NodeSpec[] = [
  {
    id: "telephony",
    stepNumber: "01",
    title: "Telephony & WebSockets Gateway",
    category: "Voice Telephony",
    tag: "Twilio WebSockets",
    technologies: ["Twilio PSTN", "FastAPI WebSockets", "mu-law Streaming"],
    description: "Ingests full-duplex telephony streams over wss:// WebSockets, managing call bootstrap, media stream frames, and live audio events.",
    architectureDetails: "Connects PSTN phone calls to the FastAPI backend gateway, routing audio frames to Deepgram while maintaining session metadata in Redis."
  },
  {
    id: "voice",
    stepNumber: "02",
    title: "Streaming Voice Processing (STT / TTS)",
    category: "Speech AI",
    tag: "Deepgram & ElevenLabs",
    technologies: ["Deepgram Nova-3 ASR", "ElevenLabs Neural TTS"],
    description: "Converts patient speech to real-time text transcripts via Deepgram Nova-3 and streams synthesized mu-law audio back via ElevenLabs.",
    architectureDetails: "Implements voice activity detection (VAD) and barge-in interruption logic to immediately pause speech synthesis when the caller speaks."
  },
  {
    id: "identity",
    stepNumber: "03",
    title: "Session State & Identity Verification",
    category: "Security & State",
    tag: "Redis & RapidFuzz",
    technologies: ["Redis Session Store", "PostgreSQL", "RapidFuzz"],
    description: "Tracks multi-turn call state in Redis and executes fuzzy identity matching against patient records before releasing sensitive details.",
    architectureDetails: "Requires patient name and DOB verification with a match score ≥ 70% (via RapidFuzz) before releasing any appointment data — a healthcare-appropriate identity check, not a certified HIPAA-compliance claim."
  },
  {
    id: "orchestrator",
    stepNumber: "04",
    title: "Multi-Agent Semantic Router",
    category: "Orchestration",
    tag: "CrewAI & Gemini Flash",
    technologies: ["CrewAI Framework", "Gemini Flash", "OpenRouter"],
    description: "Evaluates patient intent and delegates execution to specialized sub-agents (Identity Verification, Appointment Scheduling, Clinical QA).",
    architectureDetails: "Replaces rigid IVR menus with CrewAI role specialization and OpenRouter LLM routing for natural multi-turn conversations."
  },
  {
    id: "rag-tools",
    stepNumber: "05",
    title: "Hybrid RAG & Atomic Tool Execution",
    category: "Knowledge & Database",
    tag: "BM25 + Vector + Rerank",
    technologies: ["ChromaDB / FAISS", "BM25 Search", "Cross-Encoder", "PostgreSQL"],
    description: "Retrieves grounded clinic policies via hybrid sparse-dense search (BM25 + vector similarity) and executes atomic appointment updates.",
    architectureDetails: "Applies Reciprocal Rank Fusion (RRF) and cross-encoder reranking to prevent hallucinations during patient rescheduling calls."
  }
];

export default function Hero() {
  const [selectedNode, setSelectedNode] = useState<NodeSpec>(architectureNodes[3]);

  return (
    <section id="hero" className="pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Asymmetric 7:5 Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: 7 Cols — Airier, Lighter Editorial Copy */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Subtle Category Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-mono text-muted">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>AI Systems Builder & ML Engineer</span>
            </div>

            {/* Main Headline (2 lines max on desktop) */}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text leading-[1.15]">
              Architecting production-ready AI systems for voice, retrieval, and automation.
            </h1>

            {/* Short & Focused Supporting Text */}
            <p className="text-muted text-base sm:text-lg leading-relaxed max-w-xl font-sans">
              I build multi-agent workflows, streaming voice pipelines, and machine learning systems designed to ship.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#work"
                className="px-5 py-3 rounded bg-text text-bg font-medium text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                View Selected Work
                <span>↓</span>
              </a>
              <a
                href="#contact"
                className="px-5 py-3 rounded bg-surface hover:bg-surface-hover border border-border text-text font-medium text-sm transition-colors inline-flex items-center gap-2"
              >
                Get in Touch
                <span>→</span>
              </a>
            </div>

            {/* Key Verified Facts & Capabilities (Quiet & Truthful) */}
            <div className="pt-6 border-t border-border grid grid-cols-3 gap-4 font-mono text-xs text-muted max-w-md">
              <div>
                <span className="block text-[11px] text-faint uppercase mb-0.5">Flagship Platform</span>
                <span className="font-sans font-semibold text-text text-sm">AgentVoice AI</span>
              </div>
              <div>
                <span className="block text-[11px] text-faint uppercase mb-0.5">Churn Accuracy</span>
                <span className="font-sans font-semibold text-text text-sm">0.845 ROC-AUC</span>
              </div>
              <div>
                <span className="block text-[11px] text-faint uppercase mb-0.5">RAG Engine</span>
                <span className="font-sans font-semibold text-text text-sm">BM25 + Dense</span>
              </div>
            </div>

          </div>

          {/* Right Column: 5 Cols — Interactive AgentVoice AI Architecture Visualization */}
          <div className="lg:col-span-5">
            <div className="editorial-card rounded-xl p-5 md:p-6 space-y-5">
              
              {/* Product Diagram Header */}
              <div className="flex items-center justify-between border-b border-border pb-3.5">
                <div>
                  <span className="text-[11px] font-mono text-accent uppercase tracking-wider block">
                    Flagship System Architecture
                  </span>
                  <h3 className="font-display font-bold text-base md:text-lg text-text mt-0.5">
                    AgentVoice AI Pipeline
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-muted border border-border px-2 py-0.5 rounded bg-bg">
                  Interactive
                </span>
              </div>

              <p className="text-xs text-muted font-sans">
                Select an architectural stage to inspect system flow and component design:
              </p>

              {/* Diagram Flow Nodes */}
              <div className="space-y-2">
                {architectureNodes.map((node) => {
                  const isActive = selectedNode.id === node.id;
                  return (
                    <button
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      className={`w-full text-left p-3 rounded-lg diagram-node flex items-center justify-between cursor-pointer ${
                        isActive ? "active" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-mono font-medium ${isActive ? "text-accent" : "text-faint"}`}>
                          {node.stepNumber}
                        </span>
                        <div>
                          <span className="text-xs font-semibold font-sans text-text block">
                            {node.title}
                          </span>
                          <span className="text-[11px] text-muted font-sans block">
                            {node.category}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-accent">
                        {node.tag}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Node Detail Card */}
              <div className="p-3.5 rounded-lg bg-bg border border-border/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-accent uppercase">
                    Stage {selectedNode.stepNumber} // {selectedNode.category}
                  </span>
                  <span className="text-[11px] font-mono text-muted">
                    {selectedNode.tag}
                  </span>
                </div>
                <p className="text-xs text-muted font-sans leading-relaxed">
                  {selectedNode.description}
                </p>
                <div className="pt-2 border-t border-border/60">
                  <span className="text-[11px] font-mono text-faint block mb-1 uppercase">
                    Architectural Specification:
                  </span>
                  <p className="text-xs text-text font-sans leading-relaxed">
                    {selectedNode.architectureDetails}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1.5">
                  {selectedNode.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-surface border border-border text-[10px] font-mono text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}