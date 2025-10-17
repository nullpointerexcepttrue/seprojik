// src/components/Achievements.jsx
import React, { useState, useEffect } from "react";
import { db } from "../utils/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import "./Achievements.css";

const ACHIEVEMENTS = [
  { id: 1, title: "First Step 👣", desc: "Complete first quiz", goal: 1 },
  { id: 2, title: "Sharp Mind 🧠", desc: "Score 80%+ in quiz", goal: 1 },
  { id: 3, title: "Daily Dev ☀️", desc: "Login 3 days in a row", goal: 3 },
  { id: 4, title: "Night Owl 🌙", desc: "Practice after 10 PM", goal: 1 },
  { id: 5, title: "Speed Demon ⚡", desc: "Finish quiz <1min", goal: 1 },
  { id: 6, title: "Focus Mode 🎧", desc: "Use Practice Reminder", goal: 1 },
  { id: 7, title: "Sensei Rank 🥋", desc: "Complete 10 quizzes", goal: 10 },
  { id: 8, title: "Unstoppable 🔥", desc: "Log in 7 days straight", goal: 7 },
];

export default function Achievements({ user }) {
  const [unlockedIds, setUnlockedIds] = useState([]);

  useEffect(() => {
    const fetchAchievements = async () => {
      if (!user?.uid) return;
      const ref = doc(db, "achievements", user.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data();
        setUnlockedIds(data.list || []);
      }
    };

    fetchAchievements();
  }, [user]);

  return (
    <div className="achievements-panel">
      <h2 className="achievements-title">Achievements</h2>
      {ACHIEVEMENTS.map((a) => {
        const prog = unlockedIds.includes(a.id) ? a.goal : 0;
        const percent = Math.min((prog / a.goal) * 100, 100);
        const unlocked = percent >= 100;
        const emoji = a.title.match(/[\p{Emoji_Presentation}\p{Emoji}\u200d]+/gu)?.[0];
        const titleText = a.title.replace(/[\p{Emoji_Presentation}\p{Emoji}\u200d]+/gu, "");

        return (
          <div
            key={a.id}
            className={`achievement-card ${unlocked ? "unlocked" : "locked"}`}
          >
            <div className="achievement-row">
              <span className="emoji">{emoji}</span>
              <div className="achievement-info">
                <div className="achievement-title">{titleText}</div>
                <div className="achievement-desc">{a.desc}</div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${percent}%` }} />
                </div>
                <div className="achievement-status">
                  {unlocked ? "✅ Unlocked!" : `${prog}/${a.goal}`}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
