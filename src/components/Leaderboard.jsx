import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../utils/firebaseConfig";
import "./Leaderboard.css";

export default function Leaderboard({ limitCount = 10, latestResult }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const snap = await getDocs(collection(db, "results"));
        let items = snap.docs.map((doc) => doc.data());
        items = items.filter((item) => item.tries && item.tries > 0);
        items.sort((a, b) => b.score - a.score);
        items = items.slice(0, limitCount);
        setData(items);
      } catch (err) {
        console.error("Error loading leaderboard:", err);
      }
    };
    fetchLeaderboard();
  }, [limitCount]);

  return (
    <div className="leaderboard">
      <h4 className="leaderboard-title">🏆 Leaderboard</h4>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>#</th>
            <th>User</th>
            <th>Score</th>
            <th>Tries</th>
            <th>Accuracy</th>
            <th>Correct</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 && (
            <tr>
              <td colSpan="6" className="leaderboard-empty">
                No entries yet.
              </td>
            </tr>
          )}
          {data.map((item, i) => {
            const isLatest =
              latestResult &&
              item.username === latestResult.username &&
              item.tries === latestResult.tries;
            return (
              <tr
                key={i}
                className={isLatest ? "highlight-row" : ""}
              >
                <td>{i + 1}</td>
                <td>{item.username || "Guest"}</td>
                <td>{item.score || 0}</td>
                <td>{item.tries || 0}</td>
                <td>
                  {item.tries
                    ? Math.round((item.correct / item.tries) * 100) + "%"
                    : "0%"}
                </td>
                <td>{item.correct || 0}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
