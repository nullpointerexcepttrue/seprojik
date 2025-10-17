// utils/saveResult.js
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebaseConfig";

// Save quiz results to Firestore with level information
export const saveResult = async ({ 
  uid, 
  username, 
  score, 
  correct, 
  tries, 
  language,
  level = "beginner",
  passed = false 
}) => {
  try {
    await addDoc(collection(db, "results"), {
      uid: uid || "guest",
      username: username || "Guest",
      score: score || 0,
      correct: correct || 0,
      tries: tries || 0,
      language: language || "Unknown",
      level: level,
      passed: passed,
      createdAt: serverTimestamp(),
    });
    console.log("✅ Quiz result saved successfully!");
  } catch (error) {
    console.error("❌ Error saving result to Firestore:", error);
  }
};