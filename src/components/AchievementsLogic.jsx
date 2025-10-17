// AchievementsLogic.jsx
import { doc, getDoc, setDoc, updateDoc, increment } from "firebase/firestore";
import { db } from "../utils/firebaseConfig";

const ACHIEVEMENT_IDS = {
  FIRST_QUIZ: 1,
  HIGH_SCORE: 2,
  LOGIN_STREAK_3: 3,
  NIGHT_OWL: 4,
  QUIZ_UNDER_1MIN: 5,
  FOCUS_USED: 6,
  TEN_QUIZZES: 7,        
  LOGIN_STREAK_7: 8,     
};


export const handleDailyLogin = async (uid, awardAchievement) => {
  const today = new Date().toDateString();
  const lastLogin = localStorage.getItem("lastLogin");
  let streak = parseInt(localStorage.getItem("loginStreak") || "0");

  if (lastLogin !== today) {
    streak = lastLogin ? streak + 1 : 1;
    localStorage.setItem("lastLogin", today);
    localStorage.setItem("loginStreak", streak);
  }

  const userRef = doc(db, "achievements", uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) {
    await setDoc(userRef, { quizzesCompleted: 0, streak, rank: 0, list: [] });
  } else {
    await updateDoc(userRef, { streak });
  }

  if (streak >= 3) await awardAchievement(uid, ACHIEVEMENT_IDS.LOGIN_STREAK_3);
  if (streak >= 7) await awardAchievement(uid, ACHIEVEMENT_IDS.LOGIN_STREAK_7);
};

export const handleQuizComplete = async (uid, result, focusUsed, awardAchievement) => {
  const userRef = doc(db, "achievements", uid);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    await setDoc(userRef, { quizzesCompleted: 0, rank: 0, streak: 0, list: [] });
  }

  await updateDoc(userRef, {
    quizzesCompleted: increment(1),
    rank: increment(1),
  });

  const data = (await getDoc(userRef)).data();
  const scorePercent = (result.score / result.total) * 100;

  if (data.quizzesCompleted >= 1) await awardAchievement(uid, ACHIEVEMENT_IDS.FIRST_QUIZ);
  if (data.quizzesCompleted >= 10) await awardAchievement(uid, ACHIEVEMENT_IDS.TEN_QUIZZES);
  if (scorePercent >= 80) await awardAchievement(uid, ACHIEVEMENT_IDS.HIGH_SCORE);
  if (scorePercent === 100) await awardAchievement(uid, ACHIEVEMENT_IDS.PERFECT_SCORE);
  if (result.time <= 60) await awardAchievement(uid, ACHIEVEMENT_IDS.QUIZ_UNDER_1MIN);
  if (focusUsed) await awardAchievement(uid, ACHIEVEMENT_IDS.FOCUS_USED);

  const hour = new Date().getHours();
  if (hour >= 22) await awardAchievement(uid, ACHIEVEMENT_IDS.NIGHT_OWL);
};

export const awardAchievement = async (uid, id) => {
  const ref = doc(db, "achievements", uid);
  const snap = await getDoc(ref);
  const current = snap.exists() ? snap.data().list || [] : [];

  if (!current.includes(id)) {
    await updateDoc(ref, { list: [...current, id] });
    console.log("🏅 Achievement unlocked:", id);
  }
};
