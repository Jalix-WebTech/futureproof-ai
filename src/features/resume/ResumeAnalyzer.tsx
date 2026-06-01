/**
 * File: src/features/resume/ResumeAnalyzer.tsx
 * Responsibility: Resume upload and ATS-style analysis experience.
 * Dependencies: React state, Button component, MetricRing, and central API facade.
 * Business logic: Validates upload presence and displays strengths/gaps without uploading files in the MVP.
 * Potential improvements: Add server-side PDF/DOCX parsing, Firebase Storage uploads, malware scanning, and redaction of sensitive PII.
 */
import { useState } from "react";
import { MetricRing } from "@/components/ui/MetricRing";
import { Button } from "@/components/ui/Button";
import { futureProofApi } from "@/services/api/futureProofApi";
import type { AssessmentInput, ResumeAnalysis } from "@/types/domain";

type ResumeAnalyzerProps = {
  latestInput: AssessmentInput | null;
};

export function ResumeAnalyzer({ latestInput }: ResumeAnalyzerProps) {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!file) {
      setError("Upload a PDF, DOC, or DOCX resume first.");
      return;
    }

    setError(null);
    setIsLoading(true);
    try {
      const result = await futureProofApi.analyzeResume(file, latestInput);
      setAnalysis(result);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Resume analysis failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="theme-card rounded-[2rem] border p-5 sm:p-7">
      <label className="theme-muted block text-sm font-medium">
        Resume file
        <input
          className="theme-input mt-2 w-full rounded-2xl border px-4 py-3 text-sm file:mr-4 file:rounded-full file:border-0 file:bg-cyan-300 file:px-4 file:py-2 file:text-sm file:font-medium file:text-slate-950"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
        />
      </label>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="theme-muted text-sm leading-6">The MVP does not upload your file. Production should parse securely on the server.</p>
        <Button onClick={handleAnalyze} disabled={isLoading}>{isLoading ? "Analyzing..." : "Analyze resume"}</Button>
      </div>
      {error ? <p className="mt-4 rounded-2xl bg-rose-400/10 px-4 py-3 text-sm text-rose-200">{error}</p> : null}
      {analysis ? (
        <div className="mt-8 space-y-8">
          <div className="rounded-[1.5rem] bg-white p-5 text-slate-950 shadow-sm">
            <MetricRing label="ATS readiness" value={analysis.atsReadinessScore} tone="neutral" />
            <p className="mt-4 text-sm text-slate-600">Analyzed file: {analysis.fileName}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <section className="theme-inner-card rounded-2xl border p-4">
              <h3 className="text-xl font-semibold">Missing skills</h3>
              <ul className="theme-muted mt-4 space-y-2 text-sm leading-6">
                {analysis.missingSkills.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
            <section className="theme-inner-card rounded-2xl border p-4">
              <h3 className="text-xl font-semibold">Weaknesses</h3>
              <ul className="theme-muted mt-4 space-y-2 text-sm leading-6">
                {analysis.weaknesses.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
            <section className="theme-inner-card rounded-2xl border p-4">
              <h3 className="text-xl font-semibold">Improvements</h3>
              <ul className="theme-muted mt-4 space-y-2 text-sm leading-6">
                {analysis.suggestedImprovements.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>
          <p className="theme-note rounded-2xl bg-cyan-300/10 px-4 py-3 text-sm leading-6">{analysis.securityNote}</p>
        </div>
      ) : null}
    </div>
  );
}