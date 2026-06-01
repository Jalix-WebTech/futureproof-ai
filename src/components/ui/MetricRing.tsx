/**
 * File: src/components/ui/MetricRing.tsx
 * Responsibility: Visual score component for risk, resilience, and ATS readiness metrics.
 * Dependencies: Framer Motion for intentional score animation.
 * Business logic: Converts numeric scores into an accessible radial progress visualization that works on dark and light cards.
 * Potential improvements: Add threshold legends and exportable SVG snapshots for reports.
 */
import { motion } from "framer-motion";

type MetricRingProps = {
  label: string;
  value: number;
  tone: "risk" | "resilience" | "neutral";
};

export function MetricRing({ label, value, tone }: MetricRingProps) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const color = tone === "risk" ? "#fb7185" : tone === "resilience" ? "#22d3ee" : "#a78bfa";

  return (
    <div className="flex items-center gap-5" aria-label={`${label}: ${value} out of 100`}>
      <svg className="h-28 w-28 -rotate-90" viewBox="0 0 120 120" role="img">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="var(--ring-track)" strokeWidth="10" />
        <motion.circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={color}
          strokeLinecap="round"
          strokeWidth="10"
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference - (value / 100) * circumference }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          strokeDasharray={circumference}
        />
      </svg>
      <div>
        <p className="text-4xl font-semibold tracking-tight text-current">{value}</p>
        <p className="mt-1 max-w-36 text-sm leading-5 text-current opacity-70">{label}</p>
      </div>
    </div>
  );
}