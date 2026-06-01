# Testing Guide

## Manual Testing Checklist

- Page loads on desktop and mobile widths.
- Hero presents the FutureProof AI brand clearly.
- Navigation links scroll to the right sections.
- Google sign-in button returns demo user when Firebase is not configured.
- Assessment form validates empty or too-short fields.
- Assessment generation displays loading state.
- Assessment report renders scores, reasoning, skill gaps, roadmap, and 2035 simulation.
- Resume analyzer blocks analysis when no file is selected.
- Resume analyzer accepts PDF, DOC, and DOCX extensions.
- Resume analyzer displays ATS readiness and improvement recommendations.
- Repeated assessment and resume actions trigger rate-limit messages.
- Keyboard focus indicators are visible.
- Text remains readable at mobile, tablet, and desktop sizes.

## Critical User Flow Tests

1. New visitor opens the app, understands the value proposition, and starts the assessment.
2. User submits valid career data and receives a complete report.
3. User reviews skill gaps and roadmap without needing extra explanation.
4. User uploads a resume and receives targeted improvement suggestions.
5. Presenter can complete the full demo in under three minutes.

## Edge Cases

- Empty role, industry, skills, or goals.
- Very long skill lists.
- Special characters such as angle brackets in user input.
- Unsupported resume file extension.
- No Firebase environment variables.
- Multiple rapid clicks on generation buttons.

## Why These Tests Matter

These tests focus on judging impact and MVP reliability. In a hackathon, a polished and predictable demo is more important than broad automated test coverage. After the MVP, add unit tests for services, component tests for forms, and end-to-end tests for the full report generation flow.