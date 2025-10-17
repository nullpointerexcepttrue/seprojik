// src/utils/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBe1g9PEr2Jj-htmNzZBQs36wvGaFxNmIw",
  authDomain: "software-engineeringproject.firebaseapp.com",
  projectId: "software-engineeringproject",
  storageBucket: "software-engineeringproject.appspot.com",
  messagingSenderId: "141389236945",
  appId: "1:141389236945:web:202d5377fd49a7ff9853f0",
  measurementId: "G-PYTZR1LDZZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);             // ✅ Export Auth
export const db = getFirestore(app);          // ✅ Export Firestore
export const googleProvider = new GoogleAuthProvider(); // ✅ Export Google Auth
export default app;                           // optional default export
