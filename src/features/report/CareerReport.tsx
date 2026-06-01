/**
 * File: src/features/report/CareerReport.tsx
 * Responsibility: Career intelligence control center with scores, heatmap, recommendations, timeline, and action plan.
 * Dependencies: Framer Motion, reusable Card/MetricRing components, and typed report models.
 * Business logic: Converts structured AI output into a 10-second judge-friendly dashboard.
 * Potential improvements: Add collaborative sharing, exportable reports, benchmark data, and saved dashboard history.
 */
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { MetricRing } from "@/components/ui/MetricRing";
import type { CareerProjection, CareerReport as CareerReportType, RiskDimension, RoadmapItem, SkillGap } from "@/types/domain";

type CareerReportProps = {
  report: CareerReportType;
};

const riskTone = {
  Low: "bg-emerald-400/15 text-emerald-500 ring-emerald-400/25",
  Medium: "bg-amber-400/15 text-amber-500 ring-amber-400/25",
  High: "bg-rose-400/15 text-rose-500 ring-rose-400/25",
} as const;

function RadarChart({ dimensions }: { dimensions: RiskDimension[] }) {
  const center = 90;
  const maxRadius = 68;
  const points = dimensions.map((dimension, index) => {
    const angle = (Math.PI * 2 * index) / dimensions.length - Math.PI / 2;
    const radius = (dimension.value / 100) * maxRadius;
    return `${center + Math.cos(angle) * radius},${center + Math.sin(angle) * radius}`;
  });

  return (
    <div className="grid gap-5 lg:grid-cols-[220px_1fr] lg:items-center">
      <svg viewBox="0 0 180 180" className="mx-auto h-52 w-52" role="img" aria-label="Career risk radar chart">
        {[0.25, 0.5, 0.75, 1].map((level) => (
          <circle key={level} cx={center} cy={center} r={maxRadius * level} fill="none" stroke="rgba(255,255,255,0.12)" />
        ))}
        {dimensions.map((_, index) => {
          const angle = (Math.PI * 2 * index) / dimensions.length - Math.PI / 2;
          return <line key={index} x1={center} y1={center} x2={center + Math.cos(angle) * maxRadius} y2={center + Math.sin(angle) * maxRadius} stroke="rgba(255,255,255,0.1)" />;
        })}
        <motion.polygon
          points={points.join(" ")}
          fill="rgba(34,211,238,0.24)"
          stroke="#22d3ee"
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0.86, transformOrigin: "center" }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </svg>
      <div className="space-y-3">
        {dimensions.map((dimension) => (
          <div key={dimension.label}>
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="theme-text font-medium">{dimension.label}</span>
              <span className="text-cyan-200">{dimension.value}</span>
            </div>
            <p className="theme-muted mt-1 text-xs leading-5">{dimension.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillHeatmap({ gaps }: { gaps: SkillGap[] }) {
  const intensityClass = (index: number) => {
    if (index < 2) return "bg-rose-400/80 text-white";
    if (index < 4) return "bg-amber-300/80 text-slate-950";
    return "bg-emerald-300/75 text-slate-950";
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {gaps.map((gap, index) => (
        <motion.div key={gap.skill} whileHover={{ y: -4 }} className={`rounded-2xl p-4 ${intensityClass(index)}`}>
          <div className="flex items-start justify-between gap-3">
            <h4 className="font-semibold leading-5">{gap.skill}</h4>
            <span className="rounded-full bg-black/10 px-2 py-1 text-xs font-semibold">{gap.priority}</span>
          </div>
          <p className="mt-3 text-sm opacity-85">{gap.expectedImpact}</p>
          <p className="mt-2 text-xs opacity-75">Effort: {gap.learningEffort}</p>
        </motion.div>
      ))}
    </div>
  );
}

function CareerTimeline({ projections }: { projections: CareerProjection[] }) {
  return (
    <div className="space-y-5">
      {projections.map((projection, index) => (
        <motion.article
          key={projection.horizon}
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: index * 0.08 }}
          className="relative border-l border-[var(--card-border)] pl-6"
        >
          <span className="absolute -left-2 top-1 h-4 w-4 rounded-full bg-cyan-300 shadow-lg shadow-cyan-300/40" />
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">{projection.horizon}</p>
              <h4 className="theme-text mt-2 text-xl font-semibold">{projection.projectedTitle}</h4>
            </div>
            <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ring-1 ${riskTone[projection.riskLevel]}`}>
              {projection.riskLevel} risk
            </span>
          </div>
          <p className="theme-muted mt-3 text-sm">Estimated salary trajectory: {projection.salaryRange}</p>
          <p className="theme-muted mt-2 text-sm leading-6">{projection.emotionalCheckpoint}</p>
          <p className="theme-subtle mt-3 text-xs uppercase tracking-[0.16em]">Skills to unlock</p>
          <p className="theme-muted mt-1 text-sm">{projection.skillsToUnlock.join(", ")}</p>
        </motion.article>
      ))}
    </div>
  );
}

function RoadmapStrip({ title, items }: { title: string; items: RoadmapItem[] }) {
  return (
    <div className="theme-inner-card rounded-2xl border p-4">
      <h4 className="theme-text text-lg font-semibold">{title}</h4>
      <div className="mt-4 space-y-4">
        {items.map((item) => (
          <article key={`${title}-${item.month}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">{item.month}</p>
            <p className="theme-text mt-1 font-medium">{item.focus}</p>
            <p className="theme-muted mt-2 text-sm leading-6">{item.project}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function CareerReport({ report }: CareerReportProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65 }}
      className="mx-auto max-w-7xl"
    >
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Career intelligence control center</p>
          <h2 className="theme-text mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">Your AI career operating system</h2>
          <p className="theme-muted mt-4 max-w-2xl text-lg leading-8">Structured for 10-second comprehension: risk, gaps, recommendations, action plan, and future trajectory.</p>
        </div>
        <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm font-medium text-emerald-100">
          Shareable report ready
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-4">
        <Card className="lg:col-span-2">
          <h3 className="text-xl font-semibold">Career risk meter</h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <MetricRing label="Automation risk" value={report.automationRiskScore} tone="risk" />
            <MetricRing label="Career resilience" value={report.careerResilienceScore} tone="resilience" />
          </div>
        </Card>

        <Card tone="glass">
          <p className="text-sm text-cyan-100">Opportunity score</p>
          <p className="mt-4 text-6xl font-semibold tracking-tight">{report.opportunityScore}</p>
          <p className="mt-4 text-sm leading-6 text-cyan-50/80">Market demand trend: {report.categorizedSkills.marketDemandTrend}</p>
        </Card>

        <Card>
          <p className="theme-muted text-sm">Recommended next move</p>
          <p className="theme-text mt-4 text-lg font-semibold leading-7">{report.categorizedSkills.recommendedAction}</p>
        </Card>

        <Card className="lg:col-span-2">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="text-xl font-semibold">Risk radar</h3>
            <span className="theme-muted text-sm">5 dimensions</span>
          </div>
          <RadarChart dimensions={report.riskDimensions} />
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="text-xl font-semibold">AI recommendations panel</h3>
          <div className="mt-5 space-y-4">
            {report.recommendations.map((item) => (
              <motion.article key={item.category} whileHover={{ x: 4 }} className="theme-inner-card rounded-2xl border p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">{item.category}</p>
                <h4 className="theme-text mt-2 font-semibold">{item.recommendation}</h4>
                <p className="theme-muted mt-2 text-sm leading-6">{item.rationale}</p>
              </motion.article>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-4">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div>
              <h3 className="text-2xl font-semibold">Skill gap heatmap</h3>
              <p className="theme-muted mt-3 leading-7">Color intensity shows priority. Red means urgent missing skills, amber means emerging advantage, and green means lower-friction leverage.</p>
              <div className="mt-6 grid gap-4 text-sm">
                <p><span className="font-semibold text-rose-200">Missing:</span> {report.categorizedSkills.missing.join(", ")}</p>
                <p><span className="font-semibold text-amber-100">Emerging:</span> {report.categorizedSkills.emerging.join(", ")}</p>
                <p><span className="font-semibold text-emerald-200">Strong:</span> {report.categorizedSkills.strong.join(", ")}</p>
              </div>
            </div>
            <SkillHeatmap gaps={report.skillGaps} />
          </div>
        </Card>

        <Card className="lg:col-span-4">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Career timeline engine</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">Your future career trajectory</h3>
            </div>
            <p className="theme-muted max-w-sm text-sm leading-6">Salary ranges are directional estimates for demo purposes, not guarantees.</p>
          </div>
          <CareerTimeline projections={report.careerTimeline} />
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="text-xl font-semibold">Personalized action cards</h3>
          <div className="mt-5 grid gap-4">
            {report.actionCards.map((action) => (
              <motion.article key={action.title} whileHover={{ y: -3 }} className="theme-inner-card rounded-2xl border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="theme-text font-semibold">{action.title}</h4>
                    <p className="theme-muted mt-1 text-sm">{action.timeframe} | {action.difficulty}</p>
                  </div>
                  <span className="rounded-full bg-cyan-300 px-3 py-1 text-xs font-semibold text-slate-950">{action.impactScore}</span>
                </div>
                <p className="theme-muted mt-3 text-sm leading-6">{action.nextStep}</p>
              </motion.article>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="text-xl font-semibold">Roadmap snapshot</h3>
          <div className="mt-5 grid gap-4">
            <RoadmapStrip title="3 months" items={report.roadmap3Month} />
            <RoadmapStrip title="6 months" items={report.roadmap6Month} />
            <RoadmapStrip title="12 months" items={report.roadmap12Month} />
          </div>
        </Card>

        <Card tone="glass" className="lg:col-span-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-100">Future simulation</p>
          <h3 className="mt-4 text-4xl font-semibold tracking-tight">{report.futureSelf.title}</h3>
          <p className="mt-5 max-w-4xl text-lg leading-8 text-cyan-50/85">{report.futureSelf.narrative}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="border-t border-white/15 pt-5">
              <h4 className="font-semibold">Opportunities</h4>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-cyan-50/80">
                {report.futureSelf.opportunities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="border-t border-white/15 pt-5">
              <h4 className="font-semibold">Risks</h4>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-cyan-50/80">
                {report.futureSelf.risks.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="border-t border-white/15 pt-5">
              <h4 className="font-semibold">Recommended actions</h4>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-cyan-50/80">
                {report.futureSelf.recommendedActions.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}