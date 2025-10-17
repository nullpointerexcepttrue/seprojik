// App.jsx
import React, { useState, useEffect } from "react";
import { onAuthStateChanged, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./utils/firebaseConfig";
import { registerUser, loginUser, logoutUser } from "./utils/auth";
import Quiz from "./components/Quiz";
import CodeEditor from "./components/CodeEditor";
import Leaderboard from "./components/Leaderboard";
import Achievements from "./components/Achievements";
import PracticeReminder from "./components/PracticeReminder";
import Feedback from "./components/Feedback";
import {
  handleDailyLogin,
  handleQuizComplete,
  awardAchievement,
} from "./components/AchievementsLogic";
import "./App.css";
import "./styles/theme.css";

const LANGUAGES = ["Python", "C++", "C", "Java"];

function App() {
  const [user, setUser] = useState(null);
  const [guestCount, setGuestCount] = useState(0);
  const [language, setLanguage] = useState("");
  const [code, setCode] = useState("");
  const [showQuiz, setShowQuiz] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAchievements, setShowAchievements] = useState(false);
  const [latestResult, setLatestResult] = useState(null);
  const [totalQuizzes, setTotalQuizzes] = useState(0);
  const [focusUsed, setFocusUsed] = useState(false);
  const [codeHistory, setCodeHistory] = useState([]);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // 🔐 Auth listener (fix guest initialization)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      try {
        if (u) {
          setUser(u);
          await handleDailyLogin(u.uid, handleAward);
        } else {
          setUser(null); // no auto guest
        }
      } catch (err) {
        console.error("Auth error:", err);
      } finally {
        setLoading(false);
      }
    });
    return () => unsub();
  }, []);

  const handleAward = async (uid, name) => await awardAchievement(uid, name);

  const handleGoogleLogin = async () => {
    try {
      setError(null);
      await signInWithPopup(auth, googleProvider);
    } catch {
      setError("Google sign-in failed");
    }
  };

  const handleSignInFromForm = async (email, password) => {
    try {
      const userCred = await loginUser(email, password);
      setUser(userCred.user);
      setShowSignIn(false);
    } catch {
      setError("Sign-in failed");
    }
  };

  const handleRegisterFromForm = async (email, password) => {
    try {
      const userCred = await registerUser(email, password);
      setUser(userCred.user);
      setShowRegister(false);
    } catch {
      setError("Registration failed");
    }
  };

  const handleGuest = () => {
    const g = guestCount + 1;
    setGuestCount(g);
    setUser({ uid: `guest${g}`, email: `Guest ${g}` });
    setError(null);
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      setUser(null);
      setShowQuiz(false);
      setLanguage("");
      setCode("");
      setError(null);
      setTotalQuizzes(0);
      setLatestResult(null);
      setFocusUsed(false);
    } catch {
      setError("Logout failed");
    }
  };

  const handleQuizCompleted = async (result) => {
    if (!user) return;
    setLatestResult(result);
    setTotalQuizzes((prev) => prev + 1);
    await handleQuizComplete(user.uid, result, focusUsed, handleAward);
  };

  const handleFocusUsed = () => setFocusUsed(true);
  const handleCodeSubmit = () => {
    if (!code.trim()) return;
    const submission = { code, language, timestamp: Date.now() };
    setCodeHistory((prev) => [...prev, submission]);
  };

  if (loading) return <div className="card animated">Loading...</div>;

  return (
    <div className="app-container">
      {/* Header */}
      <header className="auth-box animated">
        <h1 className="title">Programming Assessment Using Levenshtein</h1>
        <p className="subtitle">
          Multi-Level Quiz: Beginner → Intermediate → Advanced
        </p>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </header>

      {/* ---------------- PRE-LOGIN ---------------- */}
      {!user ? (
        <main className="landing-prelogin">
          <div className="auth-controls card animated">
            <div className="auth-buttons">
              <button className="btn" onClick={handleGuest}>👤 Guest</button>
              <button className="btn" onClick={() => setShowSignIn(true)}>🔐 Sign In</button>
              <button className="btn" onClick={() => setShowRegister(true)}>📝 Register</button>
              <button className="btn" onClick={handleGoogleLogin}>🌐 Google</button>
            </div>
            <p className="mini">
              Guest mode saves only this session. Sign in to keep progress.
            </p>
          </div>

          <div className="info-sections">
            <section className="info-card animated">
              <h2>🎯 Web App Objectives</h2>
              <ul className="mini">
                <li>Interactive React app with quizzes + editor</li>
                <li>Feedback via Levenshtein similarity</li>
                <li>Reminders for coding consistency</li>
                <li>Leaderboard for gamification</li>
                <li>Quality checks (ISO/IEC 25010)</li>
              </ul>
            </section>

            {/* 🎨 Interactive version of Why Levenshtein */}
            <section className="info-card animated interactive-card">
              <h2>🤖 Why Levenshtein for Code Similarity?</h2>
              <p className="mini">
                The <b>Levenshtein distance</b> measures how many edits it takes to transform
                one code into another — a foundation for adaptive code similarity scoring.
              </p>
              <div className="levenshtein-meter">
                <div className="levenshtein-fill" style={{ width: "87%" }}></div>
                <span className="levenshtein-score">87% Avg. Accuracy</span>
              </div>
              <p className="mini">
                Each edit (insert/delete/replace) adjusts your score dynamically, 
                allowing detailed, fair feedback on syntax and logic similarity.
              </p>
              <button
                className="btn lev-btn"
                onClick={() => alert("Levenshtein computes minimal edits between strings.")}
              >
                Try Interactive Demo
              </button>
            </section>
          </div>

          {/* Popup forms (on-screen) */}
          {showSignIn && (
            <Popup onClose={() => setShowSignIn(false)} title="Sign In">
              <SignInForm onSubmit={handleSignInFromForm} />
            </Popup>
          )}
          {showRegister && (
            <Popup onClose={() => setShowRegister(false)} title="Register">
              <RegisterForm onSubmit={handleRegisterFromForm} />
            </Popup>
          )}
        </main>
      ) : (
        /* ---------------- POST-LOGIN ---------------- */
        <div className="landing">
          <div className="logout-bar animated">
            <span>Welcome, {user.email || "User"}</span>
            <button className="btn small-btn" onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>

          <div className="auth-box animated">
            <h2>Select Language</h2>
            <select
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value);
                setShowQuiz(true);
              }}
              className="language-select"
            >
              <option value="">-- Choose --</option>
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          {showQuiz && (
            <>
              <div className="auth-box animated">
                <h2>{language} Quiz</h2>
                <Quiz language={language} user={user} onQuizComplete={handleQuizCompleted} />
              </div>
              <div className="auth-box animated">
                <h2>{language} Editor</h2>
                <CodeEditor language={language} code={code} setCode={setCode} onSubmit={handleCodeSubmit} />
              </div>
            </>
          )}

          <div className="sidebar">
            <Leaderboard latestResult={latestResult} />
            <PracticeReminder onFocusUsed={handleFocusUsed} />
            <Feedback codeHistory={codeHistory} language={language} />
          </div>
        </div>
      )}

      {showAchievements && (
        <div className="achievements-container animated">
          <Achievements latestScore={latestResult?.score || 0} totalQuizzes={totalQuizzes} usedReminder={focusUsed} />
        </div>
      )}

      {/* CSS */}
      <style jsx>{`
        .info-sections {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-top: 25px;
        }
        .interactive-card {
          transition: 0.3s;
        }
        .interactive-card:hover {
          transform: scale(1.02);
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }
        .levenshtein-meter {
          position: relative;
          background: #e5e7eb;
          border-radius: 8px;
          height: 14px;
          margin: 10px 0;
          overflow: hidden;
        }
        .levenshtein-fill {
          background: linear-gradient(90deg, #2563eb, #22c55e);
          height: 100%;
          border-radius: 8px;
          transition: width 1s ease;
        }
        .levenshtein-score {
          font-size: 0.85rem;
          color: #2563eb;
          font-weight: bold;
          margin-left: 4px;
        }
        .popup {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex; align-items: center; justify-content: center;
        }
        .popup-box {
          background: #fff;
          padding: 20px;
          border-radius: 10px;
          width: 320px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.2);
          animation: popIn 0.4s ease-in-out;
        }
        .logout-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #f8fafc;
          border-radius: 10px;
          padding: 10px 20px;
          margin-bottom: 15px;
        }
        @keyframes popIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

/* ---------- Popup ---------- */
function Popup({ title, onClose, children }) {
  return (
    <div className="popup" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="popup-box">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h3>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "1.2rem" }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ---------- Forms ---------- */
function SignInForm({ onSubmit }) {
  const [email, setEmail] = useState(""), [password, setPassword] = useState("");
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(email, password); }}>
      <input placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
      <button className="btn">Sign In</button>
    </form>
  );
}

function RegisterForm({ onSubmit }) {
  const [email, setEmail] = useState(""), [password, setPassword] = useState(""), [confirm, setConfirm] = useState("");
  return (
    <form onSubmit={(e) => { 
      e.preventDefault();
      if (password !== confirm) return alert("Passwords do not match!");
      onSubmit(email, password);
    }}>
      <input placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
      <input placeholder="Confirm Password" type="password" value={confirm} onChange={(e)=>setConfirm(e.target.value)} required />
      <button className="btn">Register</button>
    </form>
  );
}

export default App;