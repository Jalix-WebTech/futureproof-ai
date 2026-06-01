/**
 * File: src/config/app.ts
 * Responsibility: Centralized runtime configuration for product copy, imagery, Firebase, and AI strategy.
 * Dependencies: Vite environment variables via import.meta.env.
 * Business logic: Detects whether Firebase is configured so the UI can fall back to demo authentication safely.
 * Potential improvements: Validate required production variables at startup with Zod and fail fast in CI.
 */
export const appConfig = {
  name: "FutureProof AI",
  tagline: "Helping people stay relevant in an AI-driven future.",
  heroImageUrl:
    "https://images.pexels.com/photos/8728285/pexels-photo-8728285.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920",
  demoUser: {
    id: "demo-user",
    name: "Demo User",
    email: "demo@futureproof.ai",
  },
  ai: {
    strategy: "deterministic-demo",
    productionModel: "gemini-1.5-flash",
  },
  firebase: {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? "",
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? "",
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? "",
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? "",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? "",
    appId: import.meta.env.VITE_FIREBASE_APP_ID ?? "",
  },
} as const;

export const isFirebaseConfigured = Object.values(appConfig.firebase).every(Boolean);