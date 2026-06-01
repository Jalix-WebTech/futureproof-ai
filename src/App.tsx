/**
 * File: src/App.tsx
 * Responsibility: Investor-ready application shell for the upgraded FutureProof AI demo.
 * Dependencies: React state/lazy loading, Framer Motion, auth service, assessment/resume/report features, and reusable UI primitives.
 * Business logic: Orchestrates the judge-optimized journey from onboarding to profile context, AI analysis, dashboard, action plan, and future simulation.
 * Potential improvements: Replace section scrolling with Next.js App Router routes, persist reports, and add share links backed by Firestore.
 */
import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AssessmentForm } from "@/features/assessment/AssessmentForm";
import { ResumeAnalyzer } from "@/features/resume/ResumeAnalyzer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { DashboardSkeleton } from "@/components/ui/Skeleton";
import { appConfig } from "@/config/app";
import { signInWithGoogle } from "@/services/auth/firebaseAuthService";
import type { AssessmentInput, CareerReport as CareerReportType, UserSession } from "@/types/domain";

const CareerReport = lazy(() => import("@/features/report/CareerReport").then((module) => ({ default: module.CareerReport })));

const navigationItems = [
  { label: "Onboarding", href: "#onboarding" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Timeline", href: "#dashboard" },
  { label: "Resume", href: "#resume" },
  { label: "Demo Script", href: "#demo" },
];

export default function App() {
  const [user, setUser] = useState<UserSession | null>(null);
  const [latestInput, setLatestInput] = useState<AssessmentInput | null>(null);
  const [report, setReport] = useState<CareerReportType | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("futureproof-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      return;
    }

    setTheme(window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  }, []);

  useEffect(() => {
    window.localStorage.setItem("futureproof-theme", theme);
  }, [theme]);

  const heroStyle = useMemo(
    () => ({
      backgroundImage: `${theme === "dark"
        ? "linear-gradient(90deg, rgba(2, 6, 23, 0.94) 0%, rgba(2, 6, 23, 0.76) 48%, rgba(2, 6, 23, 0.28) 100%)"
        : "linear-gradient(90deg, rgba(17, 24, 39, 0.88) 0%, rgba(31, 41, 55, 0.6) 52%, rgba(250, 250, 249, 0.08) 100%)"}, url(${appConfig.heroImageUrl})`,
    }),
    [theme],
  );

  const shellClass = "theme-app";

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      const session = await signInWithGoogle();
      setUser(session);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Authentication failed. Try demo mode.");
    }
  };

  const handleReportGenerated = (nextReport: CareerReportType, input: AssessmentInput) => {
    setReport(nextReport);
    setLatestInput(input);
    window.setTimeout(() => document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  return (
    <main className={`min-h-screen ${shellClass}`} data-theme={theme}>
      <section
        id="top"
        className="relative flex min-h-screen items-center overflow-hidden bg-cover bg-center"
        style={heroStyle}
        aria-label="FutureProof AI hero"
      >
        <nav className="theme-nav fixed left-0 right-0 top-0 z-40 border-b backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
            <a className="font-semibold tracking-tight theme-text" href="#top" aria-label="FutureProof AI home">
              FutureProof AI
            </a>
            <div className="flex items-center gap-3">
              <button
                className="button-secondary rounded-full px-3 py-2 text-sm transition"
                onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
                type="button"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </button>
              <Button size="sm" variant="secondary" onClick={handleSignIn}>
                {user ? user.name : "Google sign-in"}
              </Button>
            </div>
          </div>
        </nav>

        <div className="mx-auto w-full max-w-7xl px-5 py-32 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.32em] text-cyan-200">AI career intelligence platform</p>
            <h1 className="text-6xl font-semibold tracking-[-0.08em] text-white sm:text-8xl lg:text-9xl">
              FutureProof AI
            </h1>
            <h2 className="mt-6 max-w-2xl text-2xl font-medium tracking-tight text-slate-100 sm:text-4xl">
              Turn AI job disruption into a personalized career operating system.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Onboard your profile, generate a career risk analysis, visualize skill gaps, receive action cards, and explore your 1, 3, 5, and 10 year future career timeline.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => document.getElementById("onboarding")?.scrollIntoView({ behavior: "smooth" })}>
                Generate my career dashboard
              </Button>
              <Button variant="ghost" onClick={() => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" })}>
                View 3-minute demo flow
              </Button>
            </div>
            {authError ? <p className="mt-4 text-sm text-amber-200">{authError}</p> : null}
          </motion.div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[240px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <Card className="hidden lg:block">
            <p className="control-centre-heading text-sm font-black uppercase">Control Centre</p>
            <nav className="mt-5 space-y-2" aria-label="Product flow navigation">
              {navigationItems.map((item) => (
                <a key={item.label} href={item.href} className="theme-muted block rounded-2xl px-3 py-2 text-sm transition hover:bg-cyan-300/10 hover:text-cyan-300">
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="theme-note mt-6 rounded-2xl bg-cyan-300/10 p-4 text-sm leading-6">
              Judge focus: risk score, heatmap, action cards, and future timeline in under 3 minutes.
            </div>
          </Card>
        </aside>

        <div className="space-y-12">
          <section id="onboarding" className="scroll-mt-24">
            <div className="mb-6 grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-500">Step 1</p>
                <h2 className="theme-text mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Onboarding to profile context</h2>
              </div>
              <p className="theme-muted text-lg leading-8">
                This replaces the weak input-to-output pattern with a product journey: profile context first, then AI analysis, dashboard, action plan, and shareable report.
              </p>
            </div>
            <AssessmentForm onReportGenerated={handleReportGenerated} onGenerationStateChange={setIsGenerating} />
          </section>

          {(isGenerating || report) ? (
            <section id="dashboard" className="scroll-mt-24">
              {isGenerating ? (
                <Card>
                  <div className="mb-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-500">AI analysis in progress</p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight">Building your career intelligence dashboard</h2>
                    <p className="theme-muted mt-2">Simulating prompt planning, structured output validation, and visual report generation.</p>
                  </div>
                  <DashboardSkeleton />
                </Card>
              ) : report ? (
                <Suspense fallback={<DashboardSkeleton />}>
                  <CareerReport report={report} />
                </Suspense>
              ) : null}
            </section>
          ) : null}

          <section id="resume" className="scroll-mt-24">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-500">Step 5</p>
                <h2 className="theme-text mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Resume readiness layer</h2>
                <p className="theme-muted mt-5 text-lg leading-8">
                  The resume analyzer turns the dashboard into a hiring-readiness product. It connects profile context to ATS guidance and practical resume improvements.
                </p>
              </div>
              <ResumeAnalyzer latestInput={latestInput} />
            </div>
          </section>

          <section id="demo" className="scroll-mt-24 pb-16">
            <Card tone="glass">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-100">Hackathon judge script</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight">2-3 minute demo optimized for scoring</h2>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {[
                  ["Problem", "AI is changing job tasks faster than people can identify what to learn next."],
                  ["Onboarding", "We capture role, industry, skills, and goals to create profile memory."],
                  ["Dashboard", "Judges see risk score, resilience score, radar chart, and skill heatmap in seconds."],
                  ["Action plan", "The product turns insight into immediate action cards and a roadmap."],
                  ["Future timeline", "The 1, 3, 5, and 10 year projections create the emotional wow moment."],
                  ["Closing", "FutureProof AI helps people move from fear of AI to a practical plan for staying relevant."],
                ].map(([title, copy]) => (
                  <div key={title} className="border-t border-white/15 pt-5">
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <p className="mt-2 leading-7 text-cyan-50/80">{copy}</p>
                  </div>
                ))}
              </div>
            </Card>
          </section>
        </div>
      </div>
    </main>
  );
}