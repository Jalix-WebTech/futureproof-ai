/**
 * File: src/features/assessment/AssessmentForm.tsx
 * Responsibility: Career Risk Assessment input flow.
 * Dependencies: React Hook Form for form state, Zod for validation, AI service for report generation.
 * Business logic: Validates user profile context and asks the central API facade for a complete career intelligence report.
 * Potential improvements: Save drafts to Firestore, add multi-step onboarding, and call Gemini through a backend endpoint.
 */
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { futureProofApi } from "@/services/api/futureProofApi";
import { experienceLevels, type AssessmentInput, type CareerReport } from "@/types/domain";

const assessmentSchema = z.object({
  role: z.string().min(2, "Enter your current or target role.").max(120),
  industry: z.string().min(2, "Enter an industry.").max(120),
  experienceLevel: z.enum(experienceLevels),
  skills: z.string().min(3, "Add at least one skill.").max(1000),
  goals: z.string().min(3, "Add one career goal.").max(500),
});

type AssessmentFormValues = z.infer<typeof assessmentSchema>;

type AssessmentFormProps = {
  onReportGenerated: (report: CareerReport, input: AssessmentInput) => void;
  onGenerationStateChange?: (isGenerating: boolean) => void;
};

const inputClass = "theme-input mt-2 w-full rounded-2xl border px-4 py-3 shadow-sm transition placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-4 focus:ring-cyan-100";

export function AssessmentForm({ onReportGenerated, onGenerationStateChange }: AssessmentFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AssessmentFormValues>({
    resolver: zodResolver(assessmentSchema),
    defaultValues: {
      role: "Product Marketing Manager",
      industry: "Technology",
      experienceLevel: "Mid Level",
      skills: "strategy, communication, analytics, content marketing",
      goals: "Move into an AI product strategy role with stronger technical fluency.",
    },
  });

  const onSubmit = async (values: AssessmentFormValues) => {
    setIsLoading(true);
    onGenerationStateChange?.(true);
    setFormError(null);
    try {
      const report = await futureProofApi.createCareerReport(values);
      onReportGenerated(report, values);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not generate report.");
    } finally {
      setIsLoading(false);
      onGenerationStateChange?.(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="theme-card rounded-[2rem] border p-5 backdrop-blur sm:p-7">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-500">Onboarding and profile context</p>
        <h3 className="theme-text mt-3 text-2xl font-semibold tracking-tight">Build my career intelligence profile</h3>
        <p className="theme-muted mt-2 text-sm leading-6">The more specific your context, the more useful the analysis, timeline, and action plan become.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="theme-muted block text-sm font-medium">
          Current role
          <input className={inputClass} placeholder="e.g. Financial Analyst" {...register("role")} />
          {errors.role ? <span className="mt-2 block text-sm text-rose-600">{errors.role.message}</span> : null}
        </label>
        <label className="theme-muted block text-sm font-medium">
          Industry
          <input className={inputClass} placeholder="e.g. Finance" {...register("industry")} />
          {errors.industry ? <span className="mt-2 block text-sm text-rose-600">{errors.industry.message}</span> : null}
        </label>
      </div>
      <label className="theme-muted mt-5 block text-sm font-medium">
        Experience level
        <select className={inputClass} {...register("experienceLevel")}>
          {experienceLevels.map((level) => (
            <option key={level} value={level}>{level}</option>
          ))}
        </select>
        {errors.experienceLevel ? <span className="mt-2 block text-sm text-rose-600">{errors.experienceLevel.message}</span> : null}
      </label>
      <label className="theme-muted mt-5 block text-sm font-medium">
        Current skills
        <textarea className={`${inputClass} min-h-28 resize-y`} placeholder="Comma-separated skills" {...register("skills")} />
        {errors.skills ? <span className="mt-2 block text-sm text-rose-600">{errors.skills.message}</span> : null}
      </label>
      <label className="theme-muted mt-5 block text-sm font-medium">
        Career goals
        <textarea className={`${inputClass} min-h-24 resize-y`} placeholder="What future role or outcome do you want?" {...register("goals")} />
        {errors.goals ? <span className="mt-2 block text-sm text-rose-600">{errors.goals.message}</span> : null}
      </label>
      {formError ? <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{formError}</p> : null}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="theme-muted text-sm leading-6">Validated with Zod, rate-limited, and routed through a central API facade.</p>
        <Button type="submit" disabled={isLoading} className="min-w-52">
          {isLoading ? "Generating report..." : "Generate AI roadmap"}
        </Button>
      </div>
    </form>
  );
}