"use client";

import { useState } from "react";

type ProjectProps = {
  id: string;
  number: string;
  title: string;
  category: string;
  period: string;
  overview: string;
  problemStatement: string;
  architectureHighlights: string[];
  stack: string[];
  metrics?: string;
  repoUrl?: string;
  featured?: boolean;
};

export default function ProjectCard({
  id,
  number,
  title,
  category,
  period,
  overview,
  problemStatement,
  architectureHighlights,
  stack,
  metrics,
  repoUrl,
  featured,
}: ProjectProps) {
  const [expanded, setExpanded] = useState(false);

  if (featured) {
    return (
      <div id={id} className="editorial-card rounded-xl overflow-hidden p-6 md:p-10 space-y-8">
        
        {/* Case Study Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6 font-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-accent-dim text-accent border border-accent/20 font-semibold">
              FEATURED CASE STUDY // {number}
            </span>
            <span className="text-muted">{category}</span>
          </div>
          <div className="flex items-center gap-4 text-muted">
            {metrics && <span className="text-accent font-semibold">{metrics}</span>}
            <span>{period}</span>
          </div>
        </div>

        {/* Case Study Main Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <h3 className="font-display text-2xl md:text-4xl font-bold text-text tracking-tight">
              {title}
            </h3>
            <p className="text-muted text-base leading-relaxed font-sans">
              {overview}
            </p>
          </div>

          <div className="lg:col-span-4 p-5 rounded-lg bg-bg border border-border space-y-3 font-mono text-xs">
            <span className="text-[11px] text-faint uppercase block border-b border-border/60 pb-2">
              System Engineering Specs
            </span>
            <div className="space-y-2 text-muted font-sans text-xs">
              <div className="flex justify-between">
                <span>Architecture:</span>
                <span className="text-text font-mono text-[11px]">Multi-Agent Orchestration</span>
              </div>
              <div className="flex justify-between">
                <span>RAG Pipeline:</span>
                <span className="text-accent font-mono text-[11px]">BM25 + Chroma + Reranker</span>
              </div>
              <div className="flex justify-between">
                <span>Telephony Protocol:</span>
                <span className="text-text font-mono text-[11px]">Twilio WebSockets</span>
              </div>
            </div>
          </div>
        </div>

        {/* Engineering Highlights */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h4 className="text-xs font-mono text-accent uppercase tracking-wider">
            Key Architectural Decisions:
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-sans text-xs text-muted">
            {architectureHighlights.map((highlight, idx) => (
              <div key={idx} className="p-3.5 rounded bg-bg border border-border/70 flex items-start gap-2.5">
                <span className="text-accent font-mono shrink-0">→</span>
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Tokens */}
        <div className="flex flex-wrap gap-2 pt-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded bg-bg border border-border text-xs font-mono text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs font-mono text-muted hover:text-text transition-colors flex items-center gap-2"
          >
            <span>{expanded ? "Hide Implementation Rationale" : "Read Implementation Rationale"}</span>
            <span className="text-accent">{expanded ? "▲" : "▼"}</span>
          </button>

          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded bg-text text-bg font-medium text-xs hover:opacity-90 transition-opacity inline-flex items-center gap-2"
            >
              Inspect Source Code
              <span>→</span>
            </a>
          )}
        </div>

        {/* Expanded Rationale Drawer */}
        {expanded && (
          <div className="p-5 rounded-lg bg-bg border border-border font-sans text-xs leading-relaxed text-muted space-y-2">
            <h5 className="font-mono text-[11px] text-accent uppercase font-semibold">
              Deep-Dive Implementation Rationale:
            </h5>
            <p>{problemStatement}</p>
          </div>
        )}

      </div>
    );
  }

  // Standard Engineering Case Study Card
  return (
    <div id={id} className="editorial-card rounded-xl p-6 md:p-8 space-y-6 flex flex-col justify-between">
      <div className="space-y-4">
        
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-accent font-semibold">CASE STUDY // {number}</span>
          {metrics && <span className="text-muted">{metrics}</span>}
        </div>

        <h3 className="font-display text-xl font-bold text-text">
          {title}
        </h3>

        <p className="text-muted text-xs leading-relaxed font-sans">
          {overview}
        </p>

        <div className="space-y-2 pt-2">
          <span className="text-[11px] font-mono text-faint uppercase block">
            Engineering Highlights:
          </span>
          {architectureHighlights.map((highlight, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs font-sans text-muted">
              <span className="text-accent font-mono shrink-0">▪</span>
              <span>{highlight}</span>
            </div>
          ))}
        </div>

      </div>

      <div className="space-y-4 pt-4 border-t border-border">
        <div className="flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded bg-bg border border-border text-[11px] font-mono text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {repoUrl && (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-text hover:text-accent transition-colors inline-flex items-center gap-1.5"
          >
            Inspect Repository →
          </a>
        )}
      </div>
    </div>
  );
}