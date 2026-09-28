// ==========================================================================
// AASHA-SM TECHNOLOGIES — FIREBASE CONFIGURATION
// ==========================================================================

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCu4jz_0MIJHj1JVitg0UNwwAcw3EfZ4o4",
  authDomain: "aasha-portfolio-e924c.firebaseapp.com",
  projectId: "aasha-portfolio-e924c",
  storageBucket: "aasha-portfolio-e924c.firebasestorage.app",
  messagingSenderId: "131164667451",
  appId: "1:131164667451:web:cbeb8ce07933f1f051a61e",
  measurementId: "G-Q98H5MSVV4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore Database
export const db = getFirestore(app);

// Authentication
export const auth = getAuth(app);

export default app;
