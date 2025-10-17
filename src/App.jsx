import React, { useState, useEffect } from "react";
import { Star, Code, Trophy, Zap, Target, Brain, CheckCircle, ArrowRight, Sparkles, Play } from "lucide-react";

const LANGUAGES = ["Python", "C++", "C", "Java"];

function App() {
  const [user, setUser] = useState(null);
  const [guestCount, setGuestCount] = useState(0);
  const [language, setLanguage] = useState("");
  const [code, setCode] = useState("");
  const [showQuiz, setShowQuiz] = useState(false);
  const [error, setError] = useState(null);
  const [latestResult, setLatestResult] = useState(null);
  const [totalQuizzes, setTotalQuizzes] = useState(0);
  const [focusUsed, setFocusUsed] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [levDistance, setLevDistance] = useState(87);

  useEffect(() => {
    const interval = setInterval(() => {
      setLevDistance(prev => {
        const next = prev + (Math.random() > 0.5 ? 1 : -1);
        return Math.max(82, Math.min(95, next));
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleGuest = () => {
    const g = guestCount + 1;
    setGuestCount(g);
    setUser({ uid: `guest${g}`, email: `Guest ${g}` });
    setError(null);
  };

  const handleLogout = () => {
    setUser(null);
    setShowQuiz(false);
    setLanguage("");
    setCode("");
    setError(null);
    setTotalQuizzes(0);
    setLatestResult(null);
    setFocusUsed(false);
  };

  const handleSignInFromForm = (email) => {
    setUser({ uid: Date.now().toString(), email });
    setShowSignIn(false);
  };

  const handleRegisterFromForm = (email) => {
    setUser({ uid: Date.now().toString(), email });
    setShowRegister(false);
  };

  const features = [
    { icon: Code, title: "Interactive Coding", desc: "Real-time code editor with syntax highlighting" },
    { icon: Brain, title: "Smart Assessment", desc: "AI-powered feedback using Levenshtein algorithms" },
    { icon: Trophy, title: "Gamification", desc: "Earn achievements and climb the leaderboard" },
    { icon: Zap, title: "Instant Feedback", desc: "Get immediate results on your code submissions" }
  ];

  if (!user) {
    return (
      <div className="min-h-screen bg-black text-white overflow-hidden relative">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(rgba(6, 182, 212, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}></div>
        
        {/* Animated Gradient Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
        </div>

        {/* Header */}
        <header className="relative z-10 pt-8 pb-4 border-b border-cyan-500/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/30">
                  <Code className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    CODE_ASSESS
                  </span>
                  <div className="flex items-center space-x-1 text-xs text-cyan-400 font-mono">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></div>
                    <span>ONLINE</span>
                  </div>
                </div>
              </div>
              <div className="hidden md:flex space-x-6 text-sm font-mono">
                <a href="#features" className="text-cyan-400 hover:text-cyan-300 transition-colors">FEATURES</a>
                <a href="#how" className="text-purple-400 hover:text-purple-300 transition-colors">PROTOCOL</a>
                <a href="#pricing" className="text-pink-400 hover:text-pink-300 transition-colors">ACCESS</a>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="relative z-10 max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-16 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg px-4 py-2 font-mono text-sm">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300">AI-POWERED ASSESSMENT ENGINE</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-black leading-tight tracking-tight">
              MASTER CODE
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                WITH PRECISION
              </span>
            </h1>
            
            <p className="text-lg text-gray-400 max-w-2xl mx-auto font-mono">
              Multi-level adaptive learning • Real-time Levenshtein analysis • Neural feedback optimization
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <button
                onClick={handleGuest}
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-bold shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300 font-mono"
              >
                <span className="flex items-center space-x-2">
                  <Play className="w-5 h-5" />
                  <span>GUEST_MODE</span>
                </span>
              </button>
              
              <button
                onClick={() => setShowSignIn(true)}
                className="px-8 py-3 bg-black border border-cyan-500/50 rounded-lg font-bold hover:border-cyan-400 transition-all duration-300 font-mono text-cyan-400"
              >
                SIGN_IN
              </button>
              
              <button
                onClick={() => setShowRegister(true)}
                className="px-8 py-3 bg-black border border-purple-500/50 rounded-lg font-bold hover:border-purple-400 transition-all duration-300 font-mono text-purple-400"
              >
                REGISTER
              </button>
            </div>

            {error && (
              <div className="mt-4 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-300 font-mono text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Levenshtein Demo */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="bg-gray-900/50 border border-cyan-500/30 rounded-lg p-8 backdrop-blur-sm">
              <div className="flex items-center space-x-3 mb-4">
                <Target className="w-6 h-6 text-cyan-400" />
                <h2 className="text-2xl font-black">LEVENSHTEIN_PROTOCOL</h2>
              </div>
              
              <p className="text-gray-400 mb-6 font-mono text-sm leading-relaxed">
                Distance metric calculates minimal edits • Insert/Delete/Replace operations • Adaptive similarity scoring
              </p>

              <div className="bg-black/50 border border-cyan-500/20 rounded-lg p-6 mb-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-gray-500 font-mono">ACCURACY</span>
                  <span className="text-3xl font-black text-cyan-400">{levDistance}%</span>
                </div>
                <div className="h-4 bg-gray-800 rounded overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-purple-600 transition-all duration-1000"
                    style={{ width: `${levDistance}%` }}
                  ></div>
                </div>
              </div>

              <button
                onClick={() => alert("Demo: 'hello' vs 'hallo' = 1 edit (e→a) = 80% similarity")}
                className="w-full py-3 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg font-bold hover:from-cyan-500 hover:to-purple-500 transition-all font-mono"
              >
                RUN_DEMO
              </button>
            </div>
          </div>

          {/* Features Grid */}
          <div id="features" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredFeature(idx)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  className="bg-gray-900/50 border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-500/50 transition-all cursor-pointer"
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                    hoveredFeature === idx ? 'bg-gradient-to-br from-cyan-500 to-purple-600' : 'bg-gray-800'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold mb-2 text-cyan-400">{feature.title}</h3>
                  <p className="text-gray-500 text-sm">{feature.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Objectives */}
          <div className="bg-gray-900/50 border border-green-500/30 rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-black mb-6 text-green-400 flex items-center space-x-3">
              <CheckCircle className="w-6 h-6" />
              <span>OBJECTIVES</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                "Interactive React app with real-time quizzes",
                "Advanced feedback via Levenshtein similarity",
                "Smart reminders for consistent practice",
                "Competitive leaderboard with gamification",
                "Quality assurance based on ISO/IEC 25010"
              ].map((obj, idx) => (
                <div key={idx} className="flex items-start space-x-2">
                  <div className="w-5 h-5 rounded border border-green-500/50 flex items-center justify-center mt-0.5">
                    <span className="text-green-400 text-xs">✓</span>
                  </div>
                  <span className="text-gray-400 text-sm">{obj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-gray-500 text-sm font-mono border-t border-cyan-500/20 pt-6">
            <p>Guest mode saves session only. Sign in to keep progress.</p>
          </div>
        </main>

        {/* Modals */}
        {showSignIn && (
          <Modal onClose={() => setShowSignIn(false)} title="SIGN_IN">
            <SignInForm onSubmit={handleSignInFromForm} />
          </Modal>
        )}
        {showRegister && (
          <Modal onClose={() => setShowRegister(false)} title="REGISTER">
            <RegisterForm onSubmit={handleRegisterFromForm} />
          </Modal>
        )}
      </div>
    );
  }

  // Logged-in UI
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(rgba(6, 182, 212, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 1) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Bar */}
        <div className="bg-gray-900/50 border border-cyan-500/30 rounded-lg p-4 mb-6 flex justify-between items-center backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Code className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-mono">USER</p>
              <p className="font-bold text-cyan-400 font-mono">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-500/20 border border-red-500/50 rounded-lg hover:bg-red-500/30 transition-all font-mono text-red-400"
          >
            LOGOUT
          </button>
        </div>

        {/* Language Selection */}
        <div className="bg-gray-900/50 border border-purple-500/30 rounded-lg p-8 mb-6 backdrop-blur-sm">
          <h2 className="text-xl font-black mb-4 text-purple-400 font-mono">SELECT_LANGUAGE</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {LANGUAGES.map((lang) => (
              <button
                key={lang}
                onClick={() => {
                  setLanguage(lang);
                  setShowQuiz(true);
                }}
                className={`p-6 rounded-lg border transition-all font-mono font-bold ${
                  language === lang
                    ? 'bg-gradient-to-br from-purple-500 to-blue-500 border-transparent'
                    : 'bg-gray-900 border-purple-500/30 hover:border-purple-500/60'
                }`}
              >
                <Code className="w-8 h-8 mb-2 mx-auto" />
                <p>{lang}</p>
              </button>
            ))}
          </div>
        </div>

        {showQuiz && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Quiz */}
            <div className="bg-gray-900/50 border border-cyan-500/30 rounded-lg p-8 backdrop-blur-sm">
              <h2 className="text-xl font-black mb-4 text-cyan-400 font-mono">{language}_QUIZ</h2>
              <p className="text-gray-400 font-mono mb-4">Quiz content here...</p>
              <button className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg font-bold hover:from-cyan-500 hover:to-blue-500 transition-all font-mono">
                START
              </button>
            </div>

            {/* Editor */}
            <div className="bg-gray-900/50 border border-green-500/30 rounded-lg p-8 backdrop-blur-sm">
              <h2 className="text-xl font-black mb-4 text-green-400 font-mono">{language}_EDITOR</h2>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-64 bg-gray-950 border border-green-500/30 rounded-lg p-4 font-mono text-sm focus:outline-none focus:border-green-500 transition-colors text-green-300"
                placeholder={`// ${language} code here...`}
              />
              <button className="w-full mt-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg font-bold hover:from-green-500 hover:to-emerald-500 transition-all font-mono">
                SUBMIT
              </button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="bg-gray-900/50 border border-yellow-500/30 rounded-lg p-6 backdrop-blur-sm">
            <Trophy className="w-8 h-8 text-yellow-400 mb-2" />
            <p className="text-gray-500 text-xs font-mono">QUIZZES</p>
            <p className="text-3xl font-black text-yellow-400">{totalQuizzes}</p>
          </div>
          <div className="bg-gray-900/50 border border-purple-500/30 rounded-lg p-6 backdrop-blur-sm">
            <Star className="w-8 h-8 text-purple-400 mb-2" />
            <p className="text-gray-500 text-xs font-mono">SCORE</p>
            <p className="text-3xl font-black text-purple-400">{latestResult?.score || 0}%</p>
          </div>
          <div className="bg-gray-900/50 border border-blue-500/30 rounded-lg p-6 backdrop-blur-sm">
            <Zap className="w-8 h-8 text-blue-400 mb-2" />
            <p className="text-gray-500 text-xs font-mono">STREAK</p>
            <p className="text-3xl font-black text-blue-400">{focusUsed ? '🔥' : '0'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Modal({ onClose, title, children }) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-gray-900 border border-cyan-500/30 rounded-lg p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black text-cyan-400 font-mono">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function SignInForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="space-y-4">
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-3 bg-black border border-cyan-500/30 rounded-lg focus:outline-none focus:border-cyan-500 text-white font-mono"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-4 py-3 bg-black border border-cyan-500/30 rounded-lg focus:outline-none focus:border-cyan-500 text-white font-mono"
      />
      <button onClick={() => onSubmit(email)} className="w-full py-3 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg font-bold hover:from-cyan-500 hover:to-purple-500 transition-all font-mono">
        SIGN_IN
      </button>
    </div>
  );
}

function RegisterForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      if (password !== confirm) {
        alert("Passwords don't match!");
        return;
      }
      onSubmit(email);
    }} className="space-y-4">
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-3 bg-black border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 text-white font-mono"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-4 py-3 bg-black border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 text-white font-mono"
        required
      />
      <input
        type="password"
        placeholder="Confirm Password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        className="w-full px-4 py-3 bg-black border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 text-white font-mono"
        required
      />
      <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-bold hover:from-purple-500 hover:to-pink-500 transition-all font-mono">
        REGISTER
      </button>
    </form>
  );
}

export default App;