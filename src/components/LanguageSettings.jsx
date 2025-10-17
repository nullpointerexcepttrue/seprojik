// src/components/LanguageSettings.jsx
import React, { useState } from "react";

const languages = ["HTML", "CSS", "JavaScript", "Python", "C++", "PHP", "C#"];

const LanguageSettings = ({ onStart }) => {
  const [language, setLanguage] = useState(languages[0]);
  const [numQuestions, setNumQuestions] = useState(5);
  const [minutes, setMinutes] = useState(5);

  const handleStart = () => {
    onStart({ language, numQuestions, minutes });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Select Language & Settings</h2>

      <div>
        <label>Language: </label>
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          {languages.map((lang) => <option key={lang} value={lang}>{lang}</option>)}
        </select>
      </div>

      <div>
        <label>Number of Questions: </label>
        <input
          type="number"
          min="1"
          max="20"
          value={numQuestions}
          onChange={(e) => setNumQuestions(parseInt(e.target.value))}
        />
      </div>

      <div>
        <label>Timer (minutes): </label>
        <input
          type="number"
          min="1"
          max="60"
          value={minutes}
          onChange={(e) => setMinutes(parseInt(e.target.value))}
        />
      </div>

      <button onClick={handleStart} style={{ marginTop: "10px", padding: "5px 10px" }}>Start Session</button>
    </div>
  );
};

export default LanguageSettings;
