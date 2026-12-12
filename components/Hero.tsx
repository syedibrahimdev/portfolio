"use client";

import { useState } from "react";

interface NodeSpec {
  id: string;
  stepNumber: string;
  title: string;
  category: string;
  tag: string;
  ownership: string;
  technologies: string[];
  description: string;
  architectureDetails: string;
}

const architectureNodes: NodeSpec[] = [
  {
    id: "telephony",
    stepNumber: "01",
    title: "Telephony and WebSocket gateway",
    category: "Voice telephony",
    tag: "Twilio",
    ownership: "Tested and debugged by me",
    technologies: ["Twilio", "FastAPI", "WebSockets", "mu-law audio"],
    description:
      "Streams call audio between the phone network and the backend over WebSockets, in telephony mu-law encoding.",
    architectureDetails:
      "Built by teammates. My part: 10+ test calls a day, and tracing and fixing the bugs they exposed in this path.",
  },
  {
    id: "voice",
    stepNumber: "02",
    title: "Speech-to-text and text-to-speech",
    category: "Speech AI",
    tag: "Deepgram Nova-3, ElevenLabs",
    ownership: "Tested and debugged by me",
    technologies: ["Deepgram Nova-3", "ElevenLabs", "Barge-in"],
    description:
      "Deepgram Nova-3 transcribes the caller; ElevenLabs speaks the agent's replies. The caller can interrupt the agent mid-sentence (barge-in).",
    architectureDetails:
      "Built by teammates. I tested it end to end on live calls and fixed bugs I found.",
  },
  {
    id: "identity",
    stepNumber: "03",
    title: "Session state and identity check",
    category: "State and verification",
    tag: "Redis, RapidFuzz",
    ownership: "Built by me",
    technologies: ["Redis", "RapidFuzz"],
    description:
      "Call state (identity, workflow state, retrieval context, turns) lives in Redis with a 2-hour TTL.",
    architectureDetails:
      "Before sharing appointment details the agent fuzzy-matches the caller with RapidFuzz (partial ratio of at least 85, up to 3 attempts). A sensible check for this setting, not a compliance claim.",
  },
  {
    id: "orchestrator",
    stepNumber: "04",
    title: "Agents and routing",
    category: "Orchestration",
    tag: "CrewAI, Gemini",
    ownership: "Co-designed with my team lead",
    technologies: ["CrewAI", "Gemini via OpenRouter", "PostgreSQL"],
    description:
      "Nine CrewAI agents handle intents such as scheduling and clinic questions. Routing is keyword-first with an LLM fallback. Gemini calls go through OpenRouter.",
    architectureDetails:
      "The agent design and the PostgreSQL layer were shared work between me and my team lead.",
  },
  {
    id: "rag-tools",
    stepNumber: "05",
    title: "Hybrid retrieval",
    category: "Knowledge",
    tag: "BM25, dense, rerank",
    ownership: "Built by me",
    technologies: ["BM25", "ChromaDB", "RRF", "Cross-encoder"],
    description:
      "BM25 and ChromaDB each return the top 20, fused with Reciprocal Rank Fusion (k=60); a cross-encoder keeps the top 3.",
    architectureDetails:
      "Reranking raised top-1 hit rate from 0.55 to 0.81 but adds ~1.5 s, so it is skipped when BM25 and dense agree.",
  },
  {
    id: "scheduler-qa",
    stepNumber: "06",
    title: "Call scheduler and post-call QA",
    category: "Operations",
    tag: "APScheduler, pytest",
    ownership: "Built by me (scheduler mostly mine)",
    technologies: ["APScheduler", "pytest"],
    description:
      "Dispatches at most 3 concurrent calls, only between 9 AM and 8 PM PKT. A QA agent scores each finished call in a background thread.",
    architectureDetails:
      "I also wrote most of the project's 56 tests.",
  },
];

export default function Hero() {
  const [selectedNode, setSelectedNode] = useState<NodeSpec>(architectureNodes[4]);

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
              <span>AI / ML Engineer</span>
            </div>

            {/* Main Headline (2 lines max on desktop) */}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text leading-[1.15]">
              I build AI systems for voice, retrieval and automation, and measure them against baselines.
            </h1>

            {/* Short & Focused Supporting Text */}
            <p className="text-muted text-base sm:text-lg leading-relaxed max-w-xl font-sans">
              Hybrid retrieval, tool-calling agents, computer vision and tabular ML in Python. Final-year Computer Science student in Karachi.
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
            <div className="pt-6 border-t border-border grid grid-cols-3 gap-4 font-mono text-xs text-muted max-w-lg">
              <div>
                <span className="block text-[11px] text-faint uppercase mb-0.5">Flagship Platform</span>
                <span className="font-sans font-semibold text-text text-sm">AgentVoice AI</span>
              </div>
              <div>
                <span className="block text-[11px] text-faint uppercase mb-0.5">Retrieval hit rate</span>
                <span className="font-sans font-semibold text-text text-sm">0.55 → 0.81</span>
              </div>
              <div>
                <span className="block text-[11px] text-faint uppercase mb-0.5">Vehicle detection</span>
                <span className="font-sans font-semibold text-text text-sm">0.734 mAP50</span>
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
                    Flagship system, team project
                  </span>
                  <h3 className="font-display font-bold text-base md:text-lg text-text mt-0.5">
                    AgentVoice AI pipeline
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-muted border border-border px-2 py-0.5 rounded bg-bg">
                  Interactive
                </span>
              </div>

              <p className="text-xs text-muted font-sans">
                Select a stage. Each one says whether I built it, co-designed it or tested it.
              </p>

              {/* Diagram Flow Nodes */}
              <div className="space-y-2">
                {architectureNodes.map((node) => {
                  const isActive = selectedNode.id === node.id;
                  return (
                    <button
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      aria-pressed={isActive}
                      className={`w-full text-left p-3 rounded-lg diagram-node flex items-center justify-between gap-3 cursor-pointer ${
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
                <p className="text-sm text-muted font-sans leading-relaxed">
                  {selectedNode.description}
                </p>
                <div className="pt-2 border-t border-border/60">
                  <span className="text-[11px] font-mono text-faint block mb-1 uppercase">
                    Notes:
                  </span>
                  <p className="text-sm text-text font-sans leading-relaxed">
                    {selectedNode.architectureDetails}
                  </p>
                </div>
                <p className="text-[11px] font-mono text-accent">{selectedNode.ownership}</p>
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