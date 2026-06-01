# FutureProof AI

FutureProof AI is an AI-powered career intelligence platform that helps people understand career risk, identify skill gaps, build action plans, and visualize future career trajectories in an AI-driven labor market.

Tagline: Helping people stay relevant in an AI-driven future.

## Hackathon Upgrade Summary

The original MVP worked, but the experience was too linear: user input followed by AI output. The upgraded product now feels closer to a real SaaS platform:

- Onboarding and profile context
- AI analysis with loading skeletons
- Career intelligence dashboard
- Risk radar and skill gap heatmap
- Recommendations panel
- Personalized action cards
- Career Timeline Engine with 1, 3, 5, and 10 year projections
- Resume readiness layer
- Judge-optimized demo script inside the product

## Features

- Career Risk Score: visual automation risk and resilience meters.
- Risk Radar: five-dimension view of automation exposure, judgment, market upside, skill velocity, and portfolio proof.
- Skill Gap Heatmap: missing, emerging, and strong skills organized by priority.
- AI Recommendations Panel: protect, accelerate, and differentiate recommendations.
- Action Cards: next steps with timeframe, difficulty, and impact score.
- Career Timeline Engine: future job title evolution, salary trajectory, risk level, and required skill evolution.
- Resume Analyzer: ATS readiness and AI-era resume improvement suggestions.
- Firebase-ready Google Sign-In: real Firebase when configured, demo fallback otherwise.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- React Hook Form
- Zod
- Framer Motion
- Firebase Auth SDK

## Architecture

```text
src/
  App.tsx                         SaaS shell, sidebar, orchestration, lazy dashboard loading
  components/ui/                  Button, Card, MetricRing, Skeleton
  config/                         Centralized app and environment config
  features/assessment/            Onboarding and profile context form
  features/report/                Career intelligence dashboard
  features/resume/                Resume readiness workflow
  lib/                            Sanitization and rate limiting
  services/api/                   Central API facade used by UI features
  services/ai/                    AI output engine and prompt templates
  services/auth/                  Firebase auth abstraction
  types/                          Shared domain models
```

## Why This Structure Wins

The previous structure was functional but still demo-prototype oriented. The upgraded structure adds a central API facade, reusable dashboard components, prompt templates, and a richer domain model. This aligns with production SaaS patterns because UI components do not need to know whether data came from deterministic demo logic, Gemini, Firestore, or a future backend service.

## AI System Design

The MVP uses deterministic AI-like generation for reliable judging and zero secret exposure. The AI layer is still engineered like a production system:

- Prompt templates live in `src/services/ai/promptTemplates.ts`.
- UI calls a central API facade in `src/services/api/futureProofApi.ts`.
- Outputs follow typed schemas in `src/types/domain.ts`.
- User input is validated and sanitized before processing.
- Recommendations are categorized and visually scannable.

Production Gemini integration should run server-side through Next.js Route Handlers, Vercel Functions, or Firebase Functions. Never expose Gemini API keys through browser `VITE_` variables.

## Environment Variables

Create `.env.local` only if you want real Firebase Google sign-in:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

1. Push the repository to GitHub.
2. Import into Vercel.
3. Add Firebase variables if using real auth.
4. Deploy.
5. Add a server-side Gemini endpoint before using a live AI key.

## Security

- Zod input validation.
- Plain-text sanitization and length limits.
- React-safe rendering of AI output.
- Central API facade for consistent reliability handling.
- Client-side rate limiting for demo abuse prevention.
- Firebase rules for user-owned Firestore and Storage paths.

## Hackathon Demo Path

1. Open with the AI job disruption problem.
2. Show onboarding and profile context.
3. Generate the dashboard.
4. Explain the risk meter, radar, and heatmap.
5. Show action cards.
6. Land on the Career Timeline Engine as the wow moment.
7. Close with resume readiness and enterprise expansion.