import React, { useState, useEffect, useCallback } from "react";
import { Play, AlertTriangle, CheckCircle, Info } from "lucide-react";

// Judge0 language IDs - Only C/C++, Java, Python
const LANGUAGE_IDS = {
  Python: 71,
  Java: 62,
  "C++": 54,
  C: 50,
};

// Enhanced keywords with common variations
const KEYWORDS = {
  Python: [
    "and", "as", "assert", "async", "await", "break", "class", "continue",
    "def", "del", "elif", "else", "except", "False", "finally", "for",
    "from", "global", "if", "import", "in", "is", "lambda", "None",
    "nonlocal", "not", "or", "pass", "raise", "return", "True", "try",
    "while", "with", "yield", "print", "input", "len", "range", "int",
    "str", "float", "list", "dict", "set", "tuple", "open", "read", "write"
  ],
  "C++": [
    "int", "float", "double", "char", "bool", "void", "string",
    "cout", "cin", "endl", "return", "if", "else", "for", "while",
    "include", "namespace", "std", "using", "class", "public", "private",
    "protected", "virtual", "static", "const", "main", "vector", "array"
  ],
  C: [
    "int", "float", "double", "char", "void", "printf", "scanf",
    "return", "if", "else", "for", "while", "include", "stdio",
    "main", "struct", "typedef", "sizeof", "malloc", "free"
  ],
  Java: [
    "public", "class", "static", "void", "main", "String", "System",
    "out", "println", "print", "int", "float", "double", "boolean",
    "return", "if", "else", "for", "while", "new", "this", "super",
    "extends", "implements", "import", "package", "private", "protected"
  ],
};

// Enhanced reference codes with more comprehensive examples
const REFERENCE_CODE = {
  Java: `public class Main {
    public static void main(String[] args) {
        int x = 10;
        System.out.println("Hello World");
        for(int i = 0; i < 5; i++) {
            System.out.println(i);
        }
    }
}`,
  Python: `def greet(name):
    print(f"Hello {name}")
    return True

numbers = [1, 2, 3, 4, 5]
for num in numbers:
    print(num)`,
  "C++": `#include <iostream>
using namespace std;

int main() {
    int x = 10;
    cout << "Hello World" << endl;
    for(int i = 0; i < 5; i++) {
        cout << i << endl;
    }
    return 0;
}`,
  C: `#include <stdio.h>

int main() {
    int x = 10;
    printf("Hello World\\n");
    for(int i = 0; i < 5; i++) {
        printf("%d\\n", i);
    }
    return 0;
}`
};

// Improved Levenshtein distance calculation
const calculateLevenshtein = (str1, str2) => {
  const len1 = str1.length;
  const len2 = str2.length;
  const matrix = Array(len1 + 1).fill(null).map(() => Array(len2 + 1).fill(0));

  for (let i = 0; i <= len1; i++) matrix[i][0] = i;
  for (let j = 0; j <= len2; j++) matrix[0][j] = j;

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = str1[i - 1].toLowerCase() === str2[j - 1].toLowerCase() ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[len1][len2];
};

// Improved similarity calculation using Longest Common Subsequence
const calculateSimilarity = (str1, str2) => {
  if (!str1 || !str2) return 0;
  
  const len1 = str1.length;
  const len2 = str2.length;
  const matrix = Array(len1 + 1).fill(null).map(() => Array(len2 + 1).fill(0));

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1] + 1;
      } else {
        matrix[i][j] = Math.max(matrix[i - 1][j], matrix[i][j - 1]);
      }
    }
  }

  const lcs = matrix[len1][len2];
  const maxLen = Math.max(len1, len2);
  return (lcs / maxLen) * 100;
};

// Normalize code
const normalizeCode = (str) =>
  str
    .replace(/\/\/.*$/gm, '') // remove single-line comments
    .replace(/\/\*[\s\S]*?\*\//g, '') // remove multi-line comments
    .replace(/#.*$/gm, '') // remove Python comments
    .replace(/\s+/g, ' ')
    .replace(/[^\x00-\x7F]/g, '')
    .trim()
    .toLowerCase();

export default function ImprovedCodeEditor() {
  const [language, setLanguage] = useState("Python");
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [similarityScore, setSimilarityScore] = useState(null);
  const [metrics, setMetrics] = useState({
    correctKeywords: 0,
    totalKeywords: 0,
    typoCount: 0,
    codeQuality: 0
  });

  // Improved typo detection - NO SUGGESTIONS FOR EXACT MATCHES
  const detectTypos = useCallback((code, language) => {
    if (!code) return [];

    const words = code.match(/\b[a-zA-Z_][a-zA-Z0-9_]*\b/g) || [];
    const langKeywords = KEYWORDS[language] || [];
    const detected = [];
    const seenSuggestions = new Set();

    words.forEach((word) => {
      // CRITICAL: Skip if word exactly matches a keyword (case-insensitive)
      const isExactMatch = langKeywords.some(
        kw => kw.toLowerCase() === word.toLowerCase()
      );
      
      if (isExactMatch) return; // NO SUGGESTION FOR CORRECT KEYWORDS

      langKeywords.forEach((kw) => {
        const distance = calculateLevenshtein(word, kw);
        const maxDistance = Math.max(2, Math.floor(kw.length * 0.3));
        
        // Only suggest if: distance > 0 (not exact match) AND within threshold
        if (distance > 0 && distance <= maxDistance && word.length >= 3) {
          const suggestionKey = `${word}-${kw}`;
          if (!seenSuggestions.has(suggestionKey)) {
            seenSuggestions.add(suggestionKey);
            detected.push({ 
              word, 
              suggestion: kw,
              distance,
              confidence: Math.round((1 - distance / kw.length) * 100)
            });
          }
        }
      });
    });

    // Sort by confidence (highest first) and limit to top 5
    return detected
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 5);
  }, []);

  // Calculate code metrics
  const calculateMetrics = useCallback((code, language, typos) => {
    if (!code) return { correctKeywords: 0, totalKeywords: 0, typoCount: 0, codeQuality: 0 };

    const words = code.match(/\b[a-zA-Z_][a-zA-Z0-9_]*\b/g) || [];
    const langKeywords = KEYWORDS[language] || [];
    
    let correctKeywords = 0;
    let totalKeywordUsage = 0;

    words.forEach((word) => {
      const isKeyword = langKeywords.some(
        kw => kw.toLowerCase() === word.toLowerCase()
      );
      if (isKeyword) {
        correctKeywords++;
      }
    });

    totalKeywordUsage = words.length;
    const typoCount = typos.length;
    
    // Code quality score (0-100)
    const keywordDensity = totalKeywordUsage > 0 ? (correctKeywords / totalKeywordUsage) * 100 : 0;
    const typopenalty = Math.max(0, 100 - (typoCount * 10));
    const codeQuality = Math.round((keywordDensity * 0.5 + typopenalty * 0.5));

    return {
      correctKeywords,
      totalKeywords: totalKeywordUsage,
      typoCount,
      codeQuality: Math.min(100, codeQuality)
    };
  }, []);

  // Run code with Judge0 API
  const handleRun = async () => {
    if (!code.trim()) {
      setOutput("⚠️ Please write some code first.");
      return;
    }

    if (!LANGUAGE_IDS[language]) {
      setOutput("❌ This language cannot be executed.");
      return;
    }

    setRunning(true);
    setOutput("⏳ Running your code...");

    try {
      const response = await fetch(
        "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-RapidAPI-Key": "7dcdb03e60msh113e85cf2436896p1c5d62jsna03cb4e43904",
            "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
          },
          body: JSON.stringify({
            language_id: LANGUAGE_IDS[language],
            source_code: code,
          }),
        }
      );

      const data = await response.json();

      const result =
        data.stdout ||
        data.compile_output ||
        data.stderr ||
        data.message ||
        "No output";

      setOutput(result);
    } catch (err) {
      setOutput("❌ Error: " + err.message);
    }

    setRunning(false);
  };

  // Analyze code whenever it changes
  useEffect(() => {
    if (!code) {
      setSuggestions([]);
      setSimilarityScore(null);
      setMetrics({ correctKeywords: 0, totalKeywords: 0, typoCount: 0, codeQuality: 0 });
      return;
    }

    // Detect typos
    const typos = detectTypos(code, language);
    setSuggestions(typos);

    // Calculate metrics
    const newMetrics = calculateMetrics(code, language, typos);
    setMetrics(newMetrics);

    // Calculate similarity
    const reference = REFERENCE_CODE[language] || "";
    const normalizedCode = normalizeCode(code);
    const normalizedRef = normalizeCode(reference);

    if (normalizedRef) {
      const similarity = calculateSimilarity(normalizedCode, normalizedRef);
      setSimilarityScore(similarity);
    } else {
      setSimilarityScore(null);
    }
  }, [code, language, detectTypos, calculateMetrics]);

  // Get threshold message
  const getThresholdMessage = () => {
    if (similarityScore === null) return null;
    
    if (similarityScore >= 80) {
      return { type: "success", text: "✅ Excellent! Your code meets the similarity threshold (≥80%)" };
    } else if (similarityScore >= 60) {
      return { type: "warning", text: "⚠️ Good progress! Aim for 80% similarity to pass." };
    } else {
      return { type: "danger", text: "❌ Your code is below the threshold. Consider reviewing the reference solution." };
    }
  };

  const thresholdMsg = getThresholdMessage();

  return (
    <div style={{ padding: "20px", backgroundColor: "#0a0e27", minHeight: "100vh", color: "#e0e0e0", fontFamily: "system-ui" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ color: "#00ff99", marginBottom: "10px" }}>💻 Programming Language Assessment Tracker</h2>
        <p style={{ color: "#888", marginBottom: "30px" }}>Using Levenshtein Algorithm for Code Analysis</p>

        {/* Language Selector */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#00ff99" }}>
            Select Language:
          </label>
          <select
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value);
              setCode("");
              setOutput("");
            }}
            style={{
              padding: "10px",
              fontSize: "16px",
              borderRadius: "8px",
              border: "2px solid #00ff99",
              backgroundColor: "#1a1f3a",
              color: "#00ff99",
              cursor: "pointer",
              width: "200px"
            }}
          >
            <option value="Python">Python</option>
            <option value="Java">Java</option>
            <option value="C++">C++</option>
            <option value="C">C</option>
          </select>
        </div>

        {/* Code Editor */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#00ff99" }}>
            Write Your Code:
          </label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={`Write your ${language} code here...`}
            style={{
              width: "85%",
              height: "350px",
              padding: "14px",
              fontSize: "14px",
              fontFamily: "monospace",
              backgroundColor: "#1a1f3a",
              color: "#e0e0e0",
              border: "2px solid #00ff99",
              borderRadius: "10px",
              resize: "vertical",
              outline: "none",
              boxSizing: "border-box", 
              lineHeight: "1.5"       
            }}
          />

          />
        </div>

        {/* Run Button */}
        <button
          onClick={handleRun}
          disabled={running}
          style={{
            padding: "12px 30px",
            fontSize: "16px",
            fontWeight: "bold",
            borderRadius: "8px",
            border: "none",
            backgroundColor: running ? "#555" : "#00ff99",
            color: "#0a0e27",
            cursor: running ? "not-allowed" : "pointer",
            marginBottom: "20px",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}
        >
          <Play size={18} />
          {running ? "Running..." : "Run Code"}
        </button>

        {/* Metrics Dashboard */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
          gap: "15px", 
          marginBottom: "20px" 
        }}>
          <div style={{ 
            backgroundColor: "#1a1f3a", 
            padding: "15px", 
            borderRadius: "10px", 
            border: "2px solid #00ff99" 
          }}>
            <div style={{ fontSize: "12px", color: "#888", marginBottom: "5px" }}>Correct Keywords</div>
            <div style={{ fontSize: "24px", fontWeight: "bold", color: "#00ff99" }}>
              {metrics.correctKeywords}
            </div>
          </div>
          
          <div style={{ 
            backgroundColor: "#1a1f3a", 
            padding: "15px", 
            borderRadius: "10px", 
            border: "2px solid #ffcc00" 
          }}>
            <div style={{ fontSize: "12px", color: "#888", marginBottom: "5px" }}>Typos Detected</div>
            <div style={{ fontSize: "24px", fontWeight: "bold", color: "#ffcc00" }}>
              {metrics.typoCount}
            </div>
          </div>

          <div style={{ 
            backgroundColor: "#1a1f3a", 
            padding: "15px", 
            borderRadius: "10px", 
            border: `2px solid ${metrics.codeQuality >= 70 ? "#00ff99" : "#ff6b6b"}` 
          }}>
            <div style={{ fontSize: "12px", color: "#888", marginBottom: "5px" }}>Code Quality</div>
            <div style={{ 
              fontSize: "24px", 
              fontWeight: "bold", 
              color: metrics.codeQuality >= 70 ? "#00ff99" : "#ff6b6b" 
            }}>
              {metrics.codeQuality}%
            </div>
          </div>

          {similarityScore !== null && (
            <div style={{ 
              backgroundColor: "#1a1f3a", 
              padding: "15px", 
              borderRadius: "10px", 
              border: `2px solid ${similarityScore >= 80 ? "#00ff99" : "#ff6b6b"}` 
            }}>
              <div style={{ fontSize: "12px", color: "#888", marginBottom: "5px" }}>Similarity Score</div>
              <div style={{ 
                fontSize: "24px", 
                fontWeight: "bold", 
                color: similarityScore >= 80 ? "#00ff99" : "#ff6b6b" 
              }}>
                {similarityScore.toFixed(1)}%
              </div>
            </div>
          )}
        </div>

        {/* Typo Suggestions */}
        {suggestions.length > 0 && (
          <div style={{
            backgroundColor: "#1a1f3a",
            padding: "15px",
            borderRadius: "10px",
            border: "2px solid #ffcc00",
            marginBottom: "20px"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <AlertTriangle size={20} color="#ffcc00" />
              <strong style={{ color: "#ffcc00" }}>Typo Suggestions:</strong>
            </div>
            <ul style={{ marginLeft: "20px", marginTop: "10px" }}>
              {suggestions.map((s, i) => (
                <li key={i} style={{ marginBottom: "8px", color: "#e0e0e0" }}>
                  Replace <code style={{ 
                    backgroundColor: "#ff6b6b22", 
                    padding: "2px 6px", 
                    borderRadius: "4px", 
                    color: "#ff6b6b" 
                  }}>{s.word}</code> with{" "}
                  <code style={{ 
                    backgroundColor: "#00ff9922", 
                    padding: "2px 6px", 
                    borderRadius: "4px", 
                    color: "#00ff99" 
                  }}>{s.suggestion}</code>
                  <span style={{ color: "#888", fontSize: "12px", marginLeft: "8px" }}>
                    ({s.confidence}% confident)
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Threshold Alert */}
        {thresholdMsg && (
          <div style={{
            backgroundColor: thresholdMsg.type === "success" ? "#00ff9922" : 
                           thresholdMsg.type === "warning" ? "#ffcc0022" : "#ff6b6b22",
            padding: "15px",
            borderRadius: "10px",
            border: `2px solid ${thresholdMsg.type === "success" ? "#00ff99" : 
                                 thresholdMsg.type === "warning" ? "#ffcc00" : "#ff6b6b"}`,
            marginBottom: "20px",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}>
            {thresholdMsg.type === "success" && <CheckCircle size={20} color="#00ff99" />}
            {thresholdMsg.type === "warning" && <AlertTriangle size={20} color="#ffcc00" />}
            {thresholdMsg.type === "danger" && <AlertTriangle size={20} color="#ff6b6b" />}
            <span style={{ fontWeight: "bold" }}>{thresholdMsg.text}</span>
          </div>
        )}

        {/* Output */}
        <div style={{
          backgroundColor: "#1a1f3a",
          padding: "15px",
          borderRadius: "10px",
          border: "2px solid #00ff99"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
            <Info size={20} color="#00ff99" />
            <strong style={{ color: "#00ff99" }}>Output:</strong>
          </div>
          <pre style={{
            backgroundColor: "#0a0e27",
            color: output.includes("Error") || output.includes("error") ? "#ff6b6b" : "#00ff99",
            padding: "15px",
            borderRadius: "8px",
            minHeight: "80px",
            whiteSpace: "pre-wrap",
            fontFamily: "monospace",
            fontSize: "14px",
            margin: 0
          }}>
            {output || "No output yet. Click 'Run Code' to execute your program."}
          </pre>
        </div>
      </div>
    </div>
  );
}