/**
 * File: src/services/api/futureProofApi.ts
 * Responsibility: Central API facade for product features.
 * Dependencies: AI service, rate limiter, and domain types.
 * Business logic: Gives the UI one stable interface for career reports and resume analysis, regardless of whether the backend is mocked, Gemini, or a serverless route.
 * Potential improvements: Add request cancellation, retries with exponential backoff, telemetry, and authenticated Firestore persistence.
 */
import { checkRateLimit } from "@/lib/rateLimiter";
import { analyzeResume, generateCareerReport } from "@/services/ai/futureProofAiService";
import type { AssessmentInput, CareerReport, ResumeAnalysis } from "@/types/domain";

function assertRateLimit(key: string, limit: number): void {
  const result = checkRateLimit(key, limit, 60_000);
  if (!result.allowed) {
    throw new Error(`Please wait ${result.retryAfterSeconds} seconds before trying again.`);
  }
}

export const futureProofApi = {
  async createCareerReport(input: AssessmentInput): Promise<CareerReport> {
    assertRateLimit("career-assessment", 6);
    return generateCareerReport(input);
  },

  async analyzeResume(file: File, context: AssessmentInput | null): Promise<ResumeAnalysis> {
    assertRateLimit("resume-analysis", 5);
    return analyzeResume(file, context);
  },
};