/**
 * File: src/components/ui/Button.tsx
 * Responsibility: Reusable button primitive inspired by shadcn/ui ergonomics.
 * Dependencies: React button props and the cn utility.
 * Business logic: Standardizes accessible button styling across assessment, auth, and resume flows.
 * Potential improvements: Replace with generated shadcn/ui components in a full Next.js codebase.
 */
import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import { cn } from "@/utils/cn";

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "ghost" | "light";
    size?: "sm" | "md";
  }
>;

export function Button({ children, className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium transition disabled:cursor-not-allowed disabled:opacity-55",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300",
        size === "sm" ? "px-4 py-2 text-sm" : "px-6 py-3 text-base",
        variant === "primary" && "button-primary shadow-lg shadow-cyan-950/20",
        variant === "secondary" && "button-secondary",
        variant === "ghost" && "button-ghost bg-transparent",
        variant === "light" && "bg-slate-950 text-white shadow-lg shadow-slate-300/30 hover:bg-slate-800",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}