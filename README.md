# Syed Ibrahim Ahmed — AI/ML Engineer

Personal portfolio of Syed Ibrahim Ahmed — AI/ML Engineer building end-to-end ML pipelines, multi-agent systems, and RAG-based LLM applications.

---

## Selected Work

### AgentVoice AI — Multi-Agent Voice Platform for Healthcare (In Progress)
Final year project (team of 3) — an autonomous AI outbound calling platform for healthcare: patient reminders, rescheduling, and follow-ups. Backend developer and QA lead.

- Role-based multi-agent architecture (CrewAI) with semantic routing and RapidFuzz-based patient identity verification before sharing any information
- Hybrid RAG pipeline — BM25 + ChromaDB dense retrieval, combined via Reciprocal Rank Fusion (RRF) with cross-encoder reranking
- Real-time voice pipeline over WebSocket (Twilio, Deepgram for STT, ElevenLabs for TTS)
- Session state in Redis, persistence in PostgreSQL, React analytics dashboard
- Outbound calling is complete; inbound call handling is in development for FYP2

### AI Support Ticket Triage & RAG Auto-Resolver
Production-style support automation pipeline that classifies, resolves via RAG, and escalates tickets without manual intervention.

- Two-stage escalation: pre-RAG for urgent tickets, post-RAG for low-confidence answers
- Vector similarity search via a custom Supabase `match_documents` function
- Knowledge-base ingestion and live triage run as independent workflows for maintainability

### Customer Churn Prediction
End-to-end churn prediction on 7,043 telecom customer records.

- 0.845 ROC-AUC with a tuned XGBoost model
- Handled 26.5% class imbalance via `scale_pos_weight`
- SHAP analysis identified contract type and tenure as the strongest churn drivers
- Two-service architecture: FastAPI for inference, Streamlit as a separate client — mirrors real ML deployment patterns

---

## Tech Stack

**Site**
- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS v4
- Resend (contact form)
- Deployed on Vercel

**Projects above**
- Python, FastAPI, Streamlit
- CrewAI, Google Gemini, RAG pipelines, ChromaDB
- XGBoost, SHAP, scikit-learn
- Twilio, Deepgram, ElevenLabs
- PostgreSQL, Redis, Supabase pgvector, n8n

---

## Running Locally

```bash
git clone https://github.com/syedibrahimdev/portfolio.git
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create a `.env.local` file with: