// ==========================================================================
// AASHA-SM TECHNOLOGIES — FIREBASE CONFIGURATION
// ==========================================================================

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCu4jz_0MIJHj1JVitg0UNwwAcw3EfZ4o4",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "aasha-portfolio-e924c.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "aasha-portfolio-e924c",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "aasha-portfolio-e924c.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "131164667451",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:131164667451:web:cbeb8ce07933f1f051a61e",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-Q98H5MSVV4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore Database
export const db = getFirestore(app);

// Authentication
export const auth = getAuth(app);

export default app;
