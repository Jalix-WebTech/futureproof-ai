# System Design

## Product Goal

FutureProof AI is designed as a career intelligence control center, not a simple chatbot. The product turns profile context into structured career risk, skill gaps, action cards, and future timeline projections.

## Current MVP Architecture

```text
Browser
  |
  v
React + Vite App
  |
  +--> App Shell with sidebar navigation and demo flow
  |
  +--> Feature Modules
  |     +--> Assessment onboarding
  |     +--> Career dashboard
  |     +--> Resume analyzer
  |
  +--> Central API Facade
        |
        +--> AI service engine
        +--> Prompt templates
        +--> Rate limiter
        +--> Sanitization
        +--> Firebase auth abstraction
```

## Production Target Architecture

```text
Browser
  |
  v
Next.js App Router on Vercel
  |
  +--> Server Route: /api/career-report
  |     +--> Zod request validation
  |     +--> Prompt builder
  |     +--> Gemini API
  |     +--> JSON schema validation
  |     +--> Firestore persistence
  |
  +--> Server Route: /api/resume-analysis
        +--> Firebase Storage
        +--> Document text extraction
        +--> PII redaction
        +--> Gemini API
        +--> Structured ATS output
```

## Data Flow

1. User completes profile context in the onboarding form.
2. React Hook Form captures state efficiently.
3. Zod validates field length and required data.
4. The central API facade applies rate limiting.
5. The AI service sanitizes text and builds a future Gemini prompt.
6. The report is generated as a typed `CareerReport` object.
7. The dashboard renders meters, radar, heatmap, recommendations, action cards, and timeline.
8. Resume analysis reuses the latest profile context for targeted recommendations.

## Why The Previous Structure Was Weaker

The original MVP had feature modules and services, but the experience was still linear and the AI output was mostly report text. Judges reward fast comprehension and emotional impact. The upgrade adds:

- A SaaS-style app shell with sidebar navigation.
- Lazy-loaded dashboard rendering.
- Central API facade between UI and AI logic.
- Prompt templates for reusable AI engineering.
- Structured dashboard data instead of paragraphs.
- Timeline projections that make the future simulation memorable.

## AI Pipeline Design

```text
Profile Context
  -> Validation
  -> Sanitization
  -> Prompt Template
  -> Model or Deterministic Engine
  -> Structured Schema
  -> UI Dashboard
```

The current engine is deterministic for hackathon reliability. Production should replace the deterministic generator with Gemini while keeping the same API facade and domain models.

## Reduced Hallucination Strategy

- Require structured JSON from the model.
- Validate responses with Zod before rendering.
- Use conservative language for salary and risk estimates.
- Treat projections as directional estimates, not guarantees.
- Keep prompts modular and versioned.
- Log prompt version, model version, and validation failures.

## Performance Strategy

- React Hook Form reduces form re-renders.
- The heavy dashboard is lazy-loaded with `React.lazy` and `Suspense`.
- Loading skeletons keep the interface responsive during AI latency.
- Shared UI primitives reduce repeated rendering logic.
- Deterministic demo responses avoid unpredictable API delays during judging.

## Security And Reliability

- Threat: exposed API keys. Mitigation: no Gemini key in browser; production uses server routes.
- Threat: prompt injection. Mitigation: validation, sanitization, length caps, prompt guardrails.
- Threat: unsafe AI output. Mitigation: render structured text through React, not raw HTML.
- Threat: resume privacy risk. Mitigation: MVP does not upload file content; production uses authenticated Storage, PII redaction, and retention rules.
- Threat: cost spikes. Mitigation: client guard now, server rate limits and quotas later.

## Real-World Scaling

Large technology companies would split this into identity, profile, AI orchestration, document processing, analytics, billing, and compliance services. For a hackathon, this codebase keeps the same boundaries in a compact architecture so it is understandable, shippable, and scalable later.