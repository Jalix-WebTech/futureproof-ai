/**
 * File: src/lib/sanitize.ts
 * Responsibility: Defensive text normalization for user-generated input before it reaches AI prompts or UI state.
 * Dependencies: None.
 * Business logic: Removes angle brackets, collapses whitespace, and caps length to reduce prompt-injection and UI abuse risk.
 * Potential improvements: Add server-side validation, malware scanning for uploads, and content moderation for enterprise use.
 */
export function sanitizePlainText(value: string, maxLength = 1400): string {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function splitSkills(value: string): string[] {
  return sanitizePlainText(value)
    .split(/[,\n]/)
    .map((skill) => skill.trim())
    .filter(Boolean)
    .slice(0, 18);
}