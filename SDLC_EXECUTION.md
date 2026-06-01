# SDLC Execution Plan

## Phase 1: Requirements Analysis

Summary: The product needs a complete career resilience MVP with assessment, skill gaps, roadmaps, resume analysis, future-self simulation, security, documentation, and demo polish.

Decisions made: Prioritize the highest-impact flows and defer non-essential complexity.

Risks: The requested stack includes Next.js and server-side AI, but the provided environment is Vite.

Next steps: Build a Vite MVP with architecture that can migrate to Next.js.

## Phase 2: Product Planning

Summary: The demo flow is landing page, assessment, report, future-self simulation, resume analysis, and architecture explanation.

Decisions made: Keep one primary flow and make the 2035 report the wow moment.

Risks: Too many features could make the app feel unfinished.

Next steps: Build only MVP features and mark advanced capabilities as future roadmap.

## Phase 3: System Design

Summary: Use feature-based architecture, shared domain types, service abstractions, and centralized config.

Decisions made: Implement AI and auth behind services so the UI does not depend on vendor details.

Risks: Deterministic AI is less dynamic than live Gemini.

Next steps: Document the secure Gemini route needed for production.

## Phase 4: Project Setup

Summary: Added React Hook Form, Zod, Framer Motion, and Firebase.

Decisions made: Use lightweight local UI primitives instead of spending hackathon time generating a full shadcn/ui library.

Risks: The app is not a full Next.js implementation yet.

Next steps: Implement complete features in the Vite app.

## Phase 5: Core Development

Summary: Implemented the hero, auth demo flow, assessment form, AI-like report, roadmap, resume analyzer, and 2035 simulation.

Decisions made: Use deterministic service outputs for reliable judging and safe secrets handling.

Risks: Resume content is not parsed in-browser.

Next steps: Add server-side parsing and Gemini after the hackathon.

## Phase 6: Testing

Summary: Created a manual testing guide focused on critical demo paths and edge cases.

Decisions made: Prioritize manual QA and build verification for the MVP.

Risks: No automated test suite yet.

Next steps: Add unit and end-to-end tests after the demo.

## Phase 7: Optimization

Summary: Optimized visual hierarchy, responsive layout, keyboard focus, and intentional motion.

Decisions made: Use one hero composition with a real future-of-work visual anchor.

Risks: External image loading depends on network availability.

Next steps: Store optimized images locally before production.

## Phase 8: Deployment

Summary: Documented Vercel deployment and Firebase environment setup.

Decisions made: Keep Gemini server-side in the production plan.

Risks: Real Firebase auth requires console configuration.

Next steps: Create Firebase project, configure Google provider, and add env vars in Vercel.

## Phase 9: Demo Preparation

Summary: Created a pitch document with problem, solution, market, impact, and demo script.

Decisions made: Lead with career anxiety, show the report, and end on the 2035 simulation.

Risks: Live typing can slow the demo.

Next steps: Use prefilled defaults and a sample resume file.