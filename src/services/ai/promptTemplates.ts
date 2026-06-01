/**
 * File: src/services/ai/promptTemplates.ts
 * Responsibility: Modular prompt templates for future Gemini integration.
 * Dependencies: Domain assessment input type only.
 * Business logic: Documents how the AI is engineered to return structured, constrained, low-hallucination outputs.
 * Potential improvements: Add versioned prompt experiments, JSON schema validation, and prompt evaluation tests.
 */
import type { AssessmentInput } from "@/types/domain";

export function buildCareerIntelligencePrompt(input: AssessmentInput): string {
  return [
    "You are FutureProof AI, a career intelligence analyst.",
    "Return only valid JSON that matches the CareerReport schema.",
    "Use conservative estimates. Do not invent credentials, employers, or guaranteed salaries.",
    "Separate evidence-based risk from recommendations.",
    `Role: ${input.role}`,
    `Industry: ${input.industry}`,
    `Experience: ${input.experienceLevel}`,
    `Current skills: ${input.skills}`,
    `Career goals: ${input.goals}`,
    "Required sections: scores, riskDimensions, categorizedSkills, skillGaps, recommendations, actionCards, careerTimeline, roadmaps, futureSelf.",
  ].join("\n");
}

export const aiResponseGuardrails = [
  "Validate the response with a schema before rendering.",
  "Use ranges and confidence language for salary estimates.",
  "Avoid deterministic claims about job replacement.",
  "Prioritize actionable recommendations over generic motivation.",
];