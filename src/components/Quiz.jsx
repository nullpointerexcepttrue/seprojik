// components/Quiz.jsx
import React, { useState, useEffect } from "react";
import { getRandomQuestions } from "../utils/quizData";
import { saveResult } from "../utils/saveResult";
import { calculateLevenshtein } from "../utils/levenshtein";

const Quiz = ({ language, user, onQuizComplete }) => {
  const [currentLevel, setCurrentLevel] = useState("beginner");
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [levelAttempts, setLevelAttempts] = useState(0);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Level configurations
  const LEVELS = ["beginner", "intermediate", "advanced"];
  const PASSING_SCORE = 0.5; // 50% to pass
  const QUESTIONS_PER_QUIZ = 10;

  // Load questions when level changes
  useEffect(() => {
    loadQuestions();
  }, [currentLevel, language]);

  const loadQuestions = () => {
    const newQuestions = getRandomQuestions(language, currentLevel, QUESTIONS_PER_QUIZ);
    setQuestions(newQuestions);
    setCurrentQ(0);
    setUserAnswer("");
    setScore(0);
    setAnsweredCorrectly(0);
    setShowResult(false);
  };

  const handleAnswerSelect = (option) => {
    setUserAnswer(option);
  };

  const handleNext = () => {
    if (!userAnswer) {
      alert("Please select an answer!");
      return;
    }

    const currentQuestion = questions[currentQ];
    const correctAnswer = currentQuestion.answer;
    
    // Calculate accuracy using Levenshtein
    const distance = calculateLevenshtein(
      userAnswer.toLowerCase().trim(),
      correctAnswer.toLowerCase().trim()
    );
    const maxLen = Math.max(userAnswer.length, correctAnswer.length);
    const accuracy = maxLen === 0 ? 100 : ((maxLen - distance) / maxLen) * 100;
    
    // Consider correct if accuracy >= 80% or exact match
    const isCorrect = accuracy >= 80 || userAnswer === correctAnswer;
    
    if (isCorrect) {
      setScore(score + 1);
      setAnsweredCorrectly(answeredCorrectly + 1);
    }

    setAttempts(attempts + 1);

    // Move to next question or show results
    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
      setUserAnswer("");
    } else {
      handleQuizEnd(score + (isCorrect ? 1 : 0));
    }
  };

  const handleQuizEnd = async (finalScore) => {
    setShowResult(true);
    setLevelAttempts(levelAttempts + 1);

    const percentage = finalScore / questions.length;
    const passed = percentage >= PASSING_SCORE;

    // Save result to Firestore
    await saveResult({
      uid: user?.uid || "guest",
      username: user?.email || "Guest",
      score: finalScore,
      correct: finalScore,
      tries: attempts + 1,
      language: language,
      level: currentLevel,
      passed: passed,
    });

    // Notify parent component
    if (onQuizComplete) {
      onQuizComplete({
        score: finalScore,
        total: questions.length,
        percentage: percentage,
        level: currentLevel,
        passed: passed,
      });
    }
  };

  const handleLevelProgression = () => {
    const percentage = score / questions.length;
    const passed = percentage >= PASSING_SCORE;

    if (passed) {
      // Move to next level
      const currentLevelIndex = LEVELS.indexOf(currentLevel);
      if (currentLevelIndex < LEVELS.length - 1) {
        const nextLevel = LEVELS[currentLevelIndex + 1];
        setCurrentLevel(nextLevel);
        setLevelAttempts(0);
        setShowResult(false);
        alert(`🎉 Congratulations! You passed ${currentLevel} level. Moving to ${nextLevel} level!`);
      } else {
        // Completed all levels
        setCompleted(true);
        alert("🏆 Congratulations! You've completed all levels!");
      }
    } else {
      // Retry same level with new questions
      setLevelAttempts(levelAttempts + 1);
      loadQuestions();
      alert(`You scored ${Math.round(percentage * 100)}%. You need 50% to advance. Try again with a new set of questions!`);
    }
  };

  const handleRetry = () => {
    loadQuestions();
  };

  if (questions.length === 0) {
    return <div className="quiz-container">Loading questions...</div>;
  }

  if (completed) {
    return (
      <div className="quiz-container">
        <div className="quiz-complete">
          <h2>🏆 All Levels Completed!</h2>
          <p>You've mastered all difficulty levels for {language}!</p>
          <button className="btn" onClick={() => {
            setCurrentLevel("beginner");
            setCompleted(false);
            setLevelAttempts(0);
            loadQuestions();
          }}>
            Start Over
          </button>
        </div>
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= (PASSING_SCORE * 100);

    return (
      <div className="quiz-container">
        <div className="quiz-result">
          <h2>Quiz Results - {currentLevel.toUpperCase()} Level</h2>
          <div className="result-stats">
            <p className="result-score">Score: {score}/{questions.length}</p>
            <p className="result-percentage">Percentage: {percentage}%</p>
            <p className={passed ? "result-pass" : "result-fail"}>
              {passed ? "✅ PASSED" : "❌ FAILED"}
            </p>
            <p className="result-attempts">Level Attempts: {levelAttempts + 1}</p>
          </div>
          
          <div className="result-actions">
            {passed ? (
              <button className="btn btn-success" onClick={handleLevelProgression}>
                {LEVELS.indexOf(currentLevel) < LEVELS.length - 1 
                  ? "Proceed to Next Level" 
                  : "Complete Quiz"}
              </button>
            ) : (
              <button className="btn btn-retry" onClick={handleLevelProgression}>
                Retry Level (New Questions)
              </button>
            )}
          </div>

          <div className="level-info">
            <p>💡 You need 50% or higher to advance to the next level</p>
            <p>Current Level: {currentLevel.toUpperCase()}</p>
            {LEVELS.indexOf(currentLevel) < LEVELS.length - 1 && (
              <p>Next Level: {LEVELS[LEVELS.indexOf(currentLevel) + 1].toUpperCase()}</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQ];

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h3>Level: {currentLevel.toUpperCase()}</h3>
        <div className="quiz-progress">
          <span>Question {currentQ + 1} of {questions.length}</span>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="question-section">
        <h3 className="question-text">{currentQuestion.question}</h3>
        
        <div className="options-container">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${userAnswer === option ? "selected" : ""}`}
              onClick={() => handleAnswerSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="quiz-footer">
        <div className="score-display">
          Current Score: {score}/{currentQ + (userAnswer && currentQ < questions.length ? 1 : 0)}
        </div>
        <button className="btn btn-next" onClick={handleNext}>
          {currentQ + 1 === questions.length ? "Finish Quiz" : "Next Question"}
        </button>
      </div>

      <style jsx>{`
        .quiz-container {
          padding: 20px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .quiz-header {
          margin-bottom: 24px;
        }

        .quiz-header h3 {
          color: #2563eb;
          margin-bottom: 12px;
          font-size: 1.5em;
        }

        .quiz-progress {
          margin-top: 12px;
        }

        .quiz-progress span {
          display: block;
          margin-bottom: 8px;
          color: #64748b;
          font-size: 0.9em;
        }

        .progress-bar {
          width: 100%;
          height: 8px;
          background: #e2e8f0;
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #2563eb, #3b82f6);
          transition: width 0.3s ease;
        }

        .question-section {
          margin: 24px 0;
        }

        .question-text {
          font-size: 1.2em;
          color: #1e293b;
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .options-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .option-btn {
          padding: 16px;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 1em;
        }

        .option-btn:hover {
          border-color: #2563eb;
          background: #eff6ff;
        }

        .option-btn.selected {
          border-color: #2563eb;
          background: #dbeafe;
          font-weight: 600;
        }

        .quiz-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 24px;
          padding-top: 20px;
          border-top: 2px solid #e2e8f0;
        }

        .score-display {
          font-weight: 600;
          color: #2563eb;
          font-size: 1.1em;
        }

        .btn-next {
          padding: 12px 24px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-next:hover {
          background: #1d4ed8;
        }

        .quiz-result {
          text-align: center;
          padding: 32px;
        }

        .quiz-result h2 {
          color: #1e293b;
          margin-bottom: 24px;
        }

        .result-stats {
          background: #f8fafc;
          padding: 24px;
          border-radius: 12px;
          margin: 24px 0;
        }

        .result-stats p {
          margin: 12px 0;
          font-size: 1.1em;
        }

        .result-score {
          font-size: 2em;
          font-weight: bold;
          color: #2563eb;
        }

        .result-percentage {
          font-size: 1.5em;
          color: #64748b;
        }

        .result-pass {
          color: #16a34a;
          font-weight: bold;
          font-size: 1.3em;
        }

        .result-fail {
          color: #dc2626;
          font-weight: bold;
          font-size: 1.3em;
        }

        .result-attempts {
          color: #64748b;
          font-size: 0.95em;
        }

        .result-actions {
          margin: 24px 0;
        }

        .btn-success {
          background: #16a34a;
          color: white;
          padding: 14px 28px;
          border: none;
          border-radius: 8px;
          font-size: 1.1em;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-success:hover {
          background: #15803d;
        }

        .btn-retry {
          background: #f59e0b;
          color: white;
          padding: 14px 28px;
          border: none;
          border-radius: 8px;
          font-size: 1.1em;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-retry:hover {
          background: #d97706;
        }

        .level-info {
          margin-top: 24px;
          padding: 16px;
          background: #eff6ff;
          border-radius: 8px;
          border-left: 4px solid #2563eb;
        }

        .level-info p {
          margin: 8px 0;
          color: #1e293b;
        }

        .quiz-complete {
          text-align: center;
          padding: 48px 24px;
        }

        .quiz-complete h2 {
          font-size: 2.5em;
          color: #16a34a;
          margin-bottom: 16px;
        }

        .quiz-complete p {
          font-size: 1.3em;
          color: #64748b;
          margin-bottom: 32px;
        }
      `}</style>
    </div>
  );
};

export default Quiz;