/**
 * File: src/components/ui/Card.tsx
 * Responsibility: Reusable SaaS dashboard card primitive for dense but readable product surfaces.
 * Dependencies: React children and cn utility.
 * Business logic: None. It standardizes layout, contrast, and spacing for the intelligence dashboard.
 * Potential improvements: Add compound subcomponents, design tokens, and accessibility snapshots in a full design system.
 */
import type { PropsWithChildren } from "react";
import { cn } from "@/utils/cn";

type CardProps = PropsWithChildren<{
  className?: string;
  tone?: "dark" | "light" | "glass";
}>;

export function Card({ children, className, tone = "dark" }: CardProps) {
  return (
    <section
      className={cn(
        "rounded-[1.6rem] border p-5 transition duration-300 sm:p-6",
        tone === "dark" && "theme-card",
        tone === "light" && "theme-card",
        tone === "glass" && "theme-glass",
        className,
      )}
    >
      {children}
    </section>
  );
}