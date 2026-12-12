# Syed Ibrahim Ahmed | AI / ML Engineer

Source for my portfolio site. It lists eight projects with the measured results and the known limits of each.

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4. Deployed on Vercel. There is no backend and no environment variables: the contact section is plain email, LinkedIn and GitHub links.

## Run locally

```bash
git clone https://github.com/syedibrahimdev/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000.

## Content

Project data lives in `components/Projects.tsx`, the AgentVoice pipeline in `components/Hero.tsx`, and skills in `components/EngineeringStack.tsx`. Every number there comes from code, notebook output or an evaluation run in the project's own repository.
