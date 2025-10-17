import React, { useState } from "react";
import { levenshteinDistance } from "../utils/levenshtein";

const Quiz = ({ questionSet, language, saveResult, guestCount }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = () => {
    const correctAnswer = questionSet[currentIndex].answer;
    const similarity = levenshteinDistance(userAnswer, correctAnswer);
    if (similarity >= 80) {
      setScore((prev) => prev + 1);
      setCorrectCount((prev) => prev + 1);
      setFeedback(`✅ Correct! Similarity: ${similarity}%`);
    } else {
      setFeedback(`❌ Incorrect. Similarity: ${similarity}%`);
    }
    setUserAnswer("");
  };

  const handleNext = () => {
    if (currentIndex < questionSet.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setFeedback("");
    } else {
      const total = questionSet.length;

      alert(`Quiz Completed! Your final score: ${score}/${total}`);

      // Save to Firestore
      saveResult({
        score,
        correct: correctCount,
        total,
        language,
      });
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      {currentIndex < questionSet.length && (
        <>
          <h3>Question {currentIndex + 1}: {questionSet[currentIndex].question}</h3>
          <div>
            {questionSet[currentIndex].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => setUserAnswer(opt)}
                style={{
                  margin: "5px",
                  padding: "5px 10px",
                  backgroundColor: userAnswer === opt ? "#4caf50" : "#e0e0e0",
                  color: userAnswer === opt ? "white" : "black",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                {opt}
              </button>
            ))}
          </div>
          <div style={{ marginTop: "10px" }}>
            <input
              type="text"
              placeholder="Or type your answer..."
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              style={{ padding: "5px", width: "80%" }}
            />
          </div>
          <button
            onClick={handleSubmit}
            style={{ marginTop: "10px", padding: "5px 10px", cursor: "pointer" }}
          >
            Check Answer
          </button>
          <button
            onClick={handleNext}
            style={{ marginLeft: "10px", marginTop: "10px", padding: "5px 10px", cursor: "pointer" }}
          >
            Next Question
          </button>
          {feedback && <p style={{ marginTop: "10px", color: feedback.includes("✅") ? "green" : "red" }}>{feedback}</p>}
        </>
      )}
    </div>
  );
};

export default Quiz;
