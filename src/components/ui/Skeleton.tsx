/**
 * File: src/components/ui/Skeleton.tsx
 * Responsibility: Loading skeletons for AI-generation states.
 * Dependencies: Framer Motion for subtle shimmer and cn for class merging.
 * Business logic: Communicates progress during simulated or real AI latency without blocking the demo narrative.
 * Potential improvements: Add accessible live-region announcements for longer async jobs.
 */
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className }: SkeletonProps) {
  return (
    <motion.div
      className={cn("theme-skeleton rounded-2xl", className)}
      animate={{ opacity: [0.45, 0.9, 0.45] }}
      transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div className="grid gap-5 lg:grid-cols-4" aria-label="Loading AI career dashboard">
      <Skeleton className="h-40 lg:col-span-2" />
      <Skeleton className="h-40" />
      <Skeleton className="h-40" />
      <Skeleton className="h-80 lg:col-span-2" />
      <Skeleton className="h-80 lg:col-span-2" />
    </div>
  );
}