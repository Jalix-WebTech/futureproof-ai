/**
 * File: src/types/domain.ts
 * Responsibility: Shared domain models for FutureProof AI features.
 * Dependencies: None. Keeping types dependency-free prevents circular imports.
 * Business logic: Encodes the product language: assessments, dashboards, roadmaps, resumes, and career projections.
 * Potential improvements: Generate these types from an OpenAPI contract when backend APIs are introduced.
 */
export const experienceLevels = ["Student", "Entry Level", "Mid Level", "Senior", "Career Switcher"] as const;

export type ExperienceLevel = (typeof experienceLevels)[number];

export type AssessmentInput = {
  role: string;
  industry: string;
  experienceLevel: ExperienceLevel;
  skills: string;
  goals: string;
};

export type RiskDimension = {
  label: string;
  value: number;
  description: string;
};

export type CategorizedSkills = {
  missing: string[];
  emerging: string[];
  strong: string[];
  marketDemandTrend: "Rising" | "Stable" | "Declining";
  recommendedAction: string;
};

export type SkillGap = {
  skill: string;
  priority: "High" | "Medium" | "Low";
  learningEffort: string;
  expectedImpact: string;
  reason: string;
};

export type RoadmapItem = {
  month: string;
  focus: string;
  skills: string[];
  project: string;
  milestone: string;
  certification: string;
};

export type FutureSelfSimulation = {
  title: string;
  narrative: string;
  opportunities: string[];
  risks: string[];
  recommendedActions: string[];
};

export type CareerProjection = {
  horizon: "1 Year" | "3 Years" | "5 Years" | "10 Years";
  projectedTitle: string;
  salaryRange: string;
  riskLevel: "Low" | "Medium" | "High";
  skillsToUnlock: string[];
  emotionalCheckpoint: string;
};

export type ActionCard = {
  title: string;
  timeframe: string;
  difficulty: "Easy" | "Focused" | "Stretch";
  impactScore: number;
  nextStep: string;
};

export type AIRecommendation = {
  category: "Protect" | "Accelerate" | "Differentiate";
  recommendation: string;
  rationale: string;
};

export type CareerReport = {
  automationRiskScore: number;
  careerResilienceScore: number;
  opportunityScore: number;
  riskDimensions: RiskDimension[];
  reasoning: string;
  futureOutlook: string;
  industryTrends: string[];
  categorizedSkills: CategorizedSkills;
  skillGaps: SkillGap[];
  recommendations: AIRecommendation[];
  actionCards: ActionCard[];
  careerTimeline: CareerProjection[];
  roadmap3Month: RoadmapItem[];
  roadmap6Month: RoadmapItem[];
  roadmap12Month: RoadmapItem[];
  futureSelf: FutureSelfSimulation;
};

export type ResumeAnalysis = {
  fileName: string;
  atsReadinessScore: number;
  missingSkills: string[];
  weaknesses: string[];
  suggestedImprovements: string[];
  securityNote: string;
};

export type UserSession = {
  id: string;
  name: string;
  email: string;
};