/**
 * File: src/utils/cn.ts
 * Responsibility: Safely compose Tailwind class strings.
 * Dependencies: clsx handles conditional class names, tailwind-merge removes conflicting Tailwind utilities.
 * Business logic: None, but this keeps UI components readable and DRY.
 * Potential improvements: Export from a shared design-system package if the product grows.
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
