/**
 * File: src/services/ai/futureProofAiService.ts
 * Responsibility: AI service layer for career reports and resume analysis.
 * Dependencies: Domain types and sanitization helpers.
 * Business logic: Produces deterministic, demo-safe outputs that mimic Gemini responses without exposing API keys client-side.
 * Potential improvements: Replace internals with a secure /api/gemini endpoint, prompt templates, response schemas, and audit logs.
 */
import { sanitizePlainText, splitSkills } from "@/lib/sanitize";
import { buildCareerIntelligencePrompt } from "@/services/ai/promptTemplates";
import type { ActionCard, AIRecommendation, AssessmentInput, CareerProjection, CareerReport, ResumeAnalysis, RiskDimension, RoadmapItem, SkillGap } from "@/types/domain";

const trendLibrary: Record<string, string[]> = {
  healthcare: ["AI-assisted diagnostics", "clinical data literacy", "patient experience design", "health privacy"],
  finance: ["risk analytics", "AI governance", "fraud detection", "financial modeling"],
  education: ["AI tutoring workflows", "learning analytics", "curriculum design", "accessibility"],
  technology: ["agentic AI", "cloud architecture", "cybersecurity", "product analytics"],
  marketing: ["marketing automation", "prompt strategy", "growth analytics", "brand storytelling"],
  default: ["AI collaboration", "data literacy", "workflow automation", "human-centered problem solving"],
};

const protectiveSkills = ["strategy", "leadership", "communication", "data", "ai", "machine learning", "security", "product", "design", "cloud"];
const repetitiveRoleSignals = ["assistant", "clerk", "data entry", "support", "coordinator", "analyst", "bookkeeper", "operator"];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, Math.round(value)));
}

function inferTrendSkills(industry: string, role: string): string[] {
  const normalizedIndustry = industry.toLowerCase();
  const matchedKey = Object.keys(trendLibrary).find((key) => normalizedIndustry.includes(key)) ?? "default";
  const roleSpecific = role.toLowerCase().includes("manager")
    ? ["AI change management", "operating model design"]
    : ["automation mapping", "portfolio projects"];

  return [...trendLibrary[matchedKey], ...roleSpecific];
}

function buildSkillGaps(skills: string[], trends: string[]): SkillGap[] {
  const normalizedSkills = skills.map((skill) => skill.toLowerCase());
  const missing = trends.filter((trend) => !normalizedSkills.some((skill) => trend.toLowerCase().includes(skill) || skill.includes(trend.toLowerCase())));

  return missing.slice(0, 6).map((skill, index) => ({
    skill,
    priority: index < 2 ? "High" : index < 4 ? "Medium" : "Low",
    learningEffort: index < 2 ? "3-5 weeks" : "2-4 weeks",
    expectedImpact: index < 2 ? "High career leverage" : "Moderate differentiation",
    reason: `${skill} is becoming a practical advantage as teams redesign work around AI-enabled workflows.`,
  }));
}

function buildRiskDimensions(automationRiskScore: number, careerResilienceScore: number, opportunityScore: number): RiskDimension[] {
  return [
    {
      label: "Automation Exposure",
      value: automationRiskScore,
      description: "How much of the role is repetitive, rules-based, or easy to automate.",
    },
    {
      label: "Human Judgment",
      value: careerResilienceScore,
      description: "How much the role depends on trust, context, creativity, and decisions.",
    },
    {
      label: "Market Upside",
      value: opportunityScore,
      description: "How much demand can increase if the user adds AI-native skills.",
    },
    {
      label: "Skill Velocity",
      value: clamp(careerResilienceScore - 8),
      description: "How quickly the user can close gaps with focused projects.",
    },
    {
      label: "Portfolio Proof",
      value: clamp(opportunityScore - 10),
      description: "How strongly the user can demonstrate value through visible work.",
    },
  ];
}

function buildRecommendations(role: string, gaps: SkillGap[]): AIRecommendation[] {
  const firstGap = gaps[0]?.skill ?? "AI collaboration";
  const secondGap = gaps[1]?.skill ?? "data literacy";

  return [
    {
      category: "Protect",
      recommendation: `Convert one routine ${role} workflow into an AI-assisted operating procedure.`,
      rationale: "This reduces automation risk by showing that you can manage the system instead of being replaced by the task.",
    },
    {
      category: "Accelerate",
      recommendation: `Learn ${firstGap} and publish a small proof-of-work project within 30 days.`,
      rationale: "Visible projects create stronger hiring signals than course completion alone.",
    },
    {
      category: "Differentiate",
      recommendation: `Combine ${secondGap} with domain expertise to tell a quantified business-impact story.`,
      rationale: "The market rewards people who connect technical fluency with outcomes leaders understand.",
    },
  ];
}

function buildActionCards(gaps: SkillGap[]): ActionCard[] {
  const topSkill = gaps[0]?.skill ?? "AI collaboration";
  const secondSkill = gaps[1]?.skill ?? "data literacy";

  return [
    {
      title: "Build a proof-of-work project",
      timeframe: "7 days",
      difficulty: "Focused",
      impactScore: 92,
      nextStep: `Create a one-page case study showing how ${topSkill} improves a real workflow.`,
    },
    {
      title: "Rewrite resume bullets for AI-era roles",
      timeframe: "48 hours",
      difficulty: "Easy",
      impactScore: 81,
      nextStep: "Turn responsibilities into outcome metrics: time saved, revenue influenced, risk reduced, or quality improved.",
    },
    {
      title: "Start a market signal habit",
      timeframe: "30 days",
      difficulty: "Stretch",
      impactScore: 88,
      nextStep: `Track three job posts per week and collect repeated keywords related to ${secondSkill}.`,
    },
  ];
}

function buildCareerTimeline(role: string, gaps: SkillGap[], baseSalary: number, resilienceScore: number): CareerProjection[] {
  const skillOne = gaps[0]?.skill ?? "AI collaboration";
  const skillTwo = gaps[1]?.skill ?? "data storytelling";
  const isHighResilience = resilienceScore >= 70;
  const titleRoot = role || "Future-Ready Professional";

  return [
    {
      horizon: "1 Year",
      projectedTitle: `AI-Augmented ${titleRoot}`,
      salaryRange: `$${baseSalary}k-$${baseSalary + 18}k`,
      riskLevel: isHighResilience ? "Medium" : "High",
      skillsToUnlock: [skillOne, "AI workflow design"],
      emotionalCheckpoint: "You stop reacting to AI disruption and start using it to create visible proof of adaptability.",
    },
    {
      horizon: "3 Years",
      projectedTitle: `${titleRoot} Lead, AI Transformation`,
      salaryRange: `$${baseSalary + 22}k-$${baseSalary + 48}k`,
      riskLevel: isHighResilience ? "Low" : "Medium",
      skillsToUnlock: [skillTwo, "stakeholder influence", "automation governance"],
      emotionalCheckpoint: "You become the person teams trust to translate emerging tools into measurable business value.",
    },
    {
      horizon: "5 Years",
      projectedTitle: `Strategic ${titleRoot} Partner`,
      salaryRange: `$${baseSalary + 45}k-$${baseSalary + 78}k`,
      riskLevel: "Low",
      skillsToUnlock: ["portfolio leadership", "operating model design", "AI risk management"],
      emotionalCheckpoint: "Your career story shifts from task execution to strategic judgment, leadership, and outcomes.",
    },
    {
      horizon: "10 Years",
      projectedTitle: `Future of Work Director, ${titleRoot}`,
      salaryRange: `$${baseSalary + 82}k-$${baseSalary + 135}k`,
      riskLevel: "Low",
      skillsToUnlock: ["ecosystem strategy", "ethical AI adoption", "executive communication"],
      emotionalCheckpoint: "You are no longer protecting one job. You are designing a resilient career platform around your strengths.",
    },
  ];
}

function buildRoadmap(gaps: SkillGap[], role: string): { roadmap3Month: RoadmapItem[]; roadmap6Month: RoadmapItem[]; roadmap12Month: RoadmapItem[] } {
  const topSkills = gaps.length > 0 ? gaps.map((gap) => gap.skill) : ["AI collaboration", "data literacy", "portfolio storytelling"];

  const roadmap3Month: RoadmapItem[] = [
    {
      month: "Month 1",
      focus: "AI workflow literacy",
      skills: topSkills.slice(0, 2),
      project: `Map one repetitive ${role} workflow and redesign it with AI assistance.`,
      milestone: "Publish a before-and-after workflow summary.",
      certification: "Google AI Essentials or equivalent short course",
    },
    {
      month: "Month 2",
      focus: "Data-backed decisions",
      skills: [topSkills[2] ?? "data literacy", "dashboard storytelling"],
      project: "Create a small decision dashboard using public or sample data.",
      milestone: "Explain three decisions your dashboard improves.",
      certification: "Intro data analytics certificate",
    },
    {
      month: "Month 3",
      focus: "Portfolio proof",
      skills: [topSkills[3] ?? "portfolio projects", "communication"],
      project: "Package two projects into a concise portfolio case study.",
      milestone: "Share portfolio with five peers or mentors for feedback.",
      certification: "Role-specific AI productivity workshop",
    },
  ];

  const roadmap6Month: RoadmapItem[] = [
    {
      month: "Months 4-6",
      focus: "Specialization",
      skills: topSkills.slice(0, 4),
      project: "Build a capstone that combines domain knowledge, AI tools, and measurable business value.",
      milestone: "Demonstrate a quantified improvement such as time saved, quality gained, or risk reduced.",
      certification: "Cloud, analytics, or AI governance credential aligned to the role",
    },
  ];

  const roadmap12Month: RoadmapItem[] = [
    {
      month: "Months 7-12",
      focus: "Market positioning",
      skills: ["thought leadership", "cross-functional collaboration", topSkills[0]],
      project: "Lead or simulate a strategic AI adoption initiative for your target industry.",
      milestone: "Turn the project into resume bullets, interview stories, and a public portfolio asset.",
      certification: "Advanced specialization or vendor certification relevant to the target career path",
    },
  ];

  return { roadmap3Month, roadmap6Month, roadmap12Month };
}

export async function generateCareerReport(input: AssessmentInput): Promise<CareerReport> {
  await delay(850);

  // The prompt is built even in demo mode so the production Gemini path stays explicit and testable.
  buildCareerIntelligencePrompt(input);

  const role = sanitizePlainText(input.role, 120);
  const industry = sanitizePlainText(input.industry, 120);
  const goals = sanitizePlainText(input.goals, 300);
  const skills = splitSkills(input.skills);
  const normalizedRole = role.toLowerCase();
  const normalizedSkills = skills.join(" ").toLowerCase();
  const trendSkills = inferTrendSkills(industry, role);
  const skillGaps = buildSkillGaps(skills, trendSkills);
  const automationSignal = repetitiveRoleSignals.some((signal) => normalizedRole.includes(signal)) ? 18 : 4;
  const protection = protectiveSkills.filter((skill) => normalizedSkills.includes(skill)).length * 5;
  const experienceModifier = input.experienceLevel === "Senior" ? -8 : input.experienceLevel === "Student" ? 6 : 0;
  const automationRiskScore = clamp(46 + automationSignal + experienceModifier - protection);
  const careerResilienceScore = clamp(100 - automationRiskScore + Math.min(skills.length * 3, 18) + (goals ? 6 : 0));
  const opportunityScore = clamp(62 + skillGaps.length * 4 + (normalizedSkills.includes("ai") ? 10 : 0));
  const baseSalary = clamp(72 + (input.experienceLevel === "Senior" ? 38 : input.experienceLevel === "Entry Level" ? -12 : 0), 48, 160);
  const roadmap = buildRoadmap(skillGaps, role || "career");
  const strongSkills = skills.filter((skill) => protectiveSkills.some((protectiveSkill) => skill.toLowerCase().includes(protectiveSkill))).slice(0, 5);

  return {
    automationRiskScore,
    careerResilienceScore,
    opportunityScore,
    riskDimensions: buildRiskDimensions(automationRiskScore, careerResilienceScore, opportunityScore),
    reasoning: `${role || "This role"} in ${industry || "the selected industry"} is likely to be reshaped by automation where work is repetitive, rules-based, or documentation-heavy. Your resilience improves when you combine domain expertise with AI collaboration, data fluency, and project evidence.`,
    futureOutlook: `Over the next decade, the strongest candidates will not simply compete against AI. They will coordinate AI systems, verify outputs, manage ethical tradeoffs, and translate technology into business outcomes. Your stated goal, ${goals || "career growth"}, should be framed around measurable impact.`,
    industryTrends: trendSkills,
    categorizedSkills: {
      missing: skillGaps.slice(0, 3).map((gap) => gap.skill),
      emerging: trendSkills.slice(0, 4),
      strong: strongSkills.length > 0 ? strongSkills : skills.slice(0, 3),
      marketDemandTrend: opportunityScore > 70 ? "Rising" : "Stable",
      recommendedAction: `Prioritize ${skillGaps[0]?.skill ?? "AI collaboration"} this month and prove it with a small portfolio artifact.`,
    },
    skillGaps,
    recommendations: buildRecommendations(role || "career", skillGaps),
    actionCards: buildActionCards(skillGaps),
    careerTimeline: buildCareerTimeline(role, skillGaps, baseSalary, careerResilienceScore),
    ...roadmap,
    futureSelf: {
      title: `Your Career in 2035: ${role || "Future-Ready Professional"}`,
      narrative: "By 2035, your best path is to become the person who connects human judgment with automated execution. Instead of positioning yourself as task labor, you position yourself as an AI-enabled problem solver who can define goals, evaluate tradeoffs, and prove outcomes.",
      opportunities: [
        "Lead AI-augmented workflows that reduce busywork and improve decision speed.",
        "Differentiate with a portfolio that shows measurable business impact.",
        "Move toward roles that require judgment, trust, creativity, and cross-functional leadership.",
      ],
      risks: [
        "Remaining focused on repeatable tasks that AI tools can perform faster.",
        "Failing to show proof of modern skills through projects and outcomes.",
        "Ignoring governance, privacy, and bias concerns as automation expands.",
      ],
      recommendedActions: [
        "Build one AI-assisted portfolio project in the next 30 days.",
        "Add metrics to your resume that show speed, quality, revenue, savings, or risk reduction.",
        "Schedule a quarterly skill review against industry trends.",
      ],
    },
  };
}

export async function analyzeResume(file: File, context: AssessmentInput | null): Promise<ResumeAnalysis> {
  await delay(700);

  const fileName = sanitizePlainText(file.name, 160);
  const extension = fileName.split(".").pop()?.toLowerCase();
  const allowed = extension === "pdf" || extension === "doc" || extension === "docx";
  const contextSkills = context ? splitSkills(context.skills) : [];
  const missingSkills = context ? buildSkillGaps(contextSkills, inferTrendSkills(context.industry, context.role)).map((gap) => gap.skill) : ["AI collaboration", "data literacy", "portfolio metrics"];

  return {
    fileName,
    atsReadinessScore: allowed ? 78 : 42,
    missingSkills: missingSkills.slice(0, 5),
    weaknesses: [
      "Impact statements may be too task-focused instead of outcome-focused.",
      "AI-era skills should be connected to concrete projects and measurable results.",
      "Keywords should be aligned with the target role, not just previous responsibilities.",
    ],
    suggestedImprovements: [
      "Rewrite bullets using action, scope, metric, and business result.",
      "Add a skills section that includes AI tools, data literacy, and domain-specific emerging skills.",
      "Include two portfolio links or project summaries that prove adaptability.",
    ],
    securityNote: allowed
      ? "MVP note: the file is validated in-browser and not uploaded. Production should extract text server-side and store resumes with least-privilege Firebase Storage rules."
      : "Unsupported file type. Upload PDF, DOC, or DOCX for ATS-style analysis.",
  };
}