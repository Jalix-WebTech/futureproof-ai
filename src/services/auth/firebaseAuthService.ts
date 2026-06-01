/**
 * File: src/services/auth/firebaseAuthService.ts
 * Responsibility: Authentication service abstraction for Google sign-in.
 * Dependencies: Firebase Auth SDK and centralized app configuration.
 * Business logic: Uses real Firebase when env vars exist, otherwise returns a demo session for hackathon reliability.
 * Potential improvements: Add sign-out, auth state listeners, Firestore user profiles, and Firebase App Check.
 */
import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { appConfig, isFirebaseConfigured } from "@/config/app";
import type { UserSession } from "@/types/domain";

let firebaseApp: FirebaseApp | null = null;

function getFirebaseApp(): FirebaseApp {
  if (!firebaseApp) {
    firebaseApp = initializeApp(appConfig.firebase);
  }
  return firebaseApp;
}

export async function signInWithGoogle(): Promise<UserSession> {
  if (!isFirebaseConfigured) {
    return appConfig.demoUser;
  }

  const auth = getAuth(getFirebaseApp());
  const provider = new GoogleAuthProvider();
  const credential = await signInWithPopup(auth, provider);

  return {
    id: credential.user.uid,
    name: credential.user.displayName ?? "FutureProof User",
    email: credential.user.email ?? "unknown@futureproof.ai",
  };
}