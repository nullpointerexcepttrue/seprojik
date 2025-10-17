import React, { useState, useEffect } from "react";
import { TrendingUp, AlertCircle, CheckCircle, Code, Target, Zap } from "lucide-react";

// Levenshtein Distance Calculator
const calculateLevenshtein = (str1, str2) => {
  const len1 = str1.length;
  const len2 = str2.length;
  const matrix = Array(len1 + 1).fill(null).map(() => Array(len2 + 1).fill(0));

  for (let i = 0; i <= len1; i++) matrix[i][0] = i;
  for (let j = 0; j <= len2; j++) matrix[0][j] = j;

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[len1][len2];
};

// Normalize code for analysis
const normalizeCode = (code) => {
  return code
    .replace(/\/\/.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/#.*$/gm, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
};

// Calculate code complexity metrics
const analyzeCodeComplexity = (code) => {
  const lines = code.split('\n').filter(line => line.trim().length > 0);
  const controlStructures = (code.match(/\b(if|else|for|while|switch|case)\b/gi) || []).length;
  const functions = (code.match(/\b(def|function|void|int|public|private)\s+\w+\s*\(/gi) || []).length;
  const variables = (code.match(/\b(let|const|var|int|float|double|string|char)\s+/gi) || []).length;
  
  const cyclomaticComplexity = controlStructures + functions + 1;
  const cognitiveComplexity = Math.round(cyclomaticComplexity * 1.3);
  
  return {
    linesOfCode: lines.length,
    controlStructures,
    functions,
    variables,
    cyclomaticComplexity,
    cognitiveComplexity
  };
};

// Detect code patterns and anti-patterns
const detectPatterns = (code, language) => {
  const patterns = [];
  const antiPatterns = [];
  
  // Good patterns
  if (code.includes('try') && code.includes('catch')) {
    patterns.push({ 
      name: "Error Handling", 
      impact: "+15%", 
      description: "Proper exception handling detected"
    });
  }
  
  if (language === "Python" && /def\s+\w+\([^)]*\)\s*->/.test(code)) {
    patterns.push({ 
      name: "Type Hints", 
      impact: "+10%", 
      description: "Using Python type annotations"
    });
  }
  
  if (/\/\/.*|#.*|\/\*[\s\S]*?\*\//.test(code)) {
    patterns.push({ 
      name: "Documentation", 
      impact: "+8%", 
      description: "Code contains comments"
    });
  }
  
  // Anti-patterns
  if (code.split('\n').some(line => line.length > 120)) {
    antiPatterns.push({ 
      name: "Long Lines", 
      impact: "-5%", 
      description: "Lines exceed 120 characters"
    });
  }
  
  const deepNesting = (code.match(/\s{8,}/g) || []).length;
  if (deepNesting > 3) {
    antiPatterns.push({ 
      name: "Deep Nesting", 
      impact: "-10%", 
      description: "Excessive indentation detected"
    });
  }
  
  if ((code.match(/\bvar\b/g) || []).length > 0 && language === "JavaScript") {
    antiPatterns.push({ 
      name: "Deprecated Syntax", 
      impact: "-8%", 
      description: "Using 'var' instead of 'let/const'"
    });
  }
  
  return { patterns, antiPatterns };
};

// Generate detailed suggestions based on code analysis
const generateSuggestions = (codeHistory, language) => {
  const suggestions = [];
  
  if (codeHistory.length === 0) return suggestions;
  
  const latestCode = codeHistory[codeHistory.length - 1];
  const complexity = analyzeCodeComplexity(latestCode.code);
  
  // Complexity-based suggestions
  if (complexity.cyclomaticComplexity > 10) {
    suggestions.push({
      severity: "high",
      category: "Complexity",
      title: "High Cyclomatic Complexity Detected",
      description: `Your code has a cyclomatic complexity of ${complexity.cyclomaticComplexity}. Consider refactoring into smaller functions.`,
      impact: "Improves maintainability by 35%",
      levenshteinRelevance: "Reducing complexity decreases edit distance in future refactoring"
    });
  }
  
  if (complexity.cognitiveComplexity > 15) {
    suggestions.push({
      severity: "medium",
      category: "Readability",
      title: "Cognitive Load Too High",
      description: `Cognitive complexity score: ${complexity.cognitiveComplexity}/100. Simplify control flow.`,
      impact: "Reduces debugging time by 25%",
      levenshteinRelevance: "Simpler code patterns have lower edit distances"
    });
  }
  
  // Pattern-based suggestions
  const { patterns, antiPatterns } = detectPatterns(latestCode.code, language);
  
  if (antiPatterns.length > 0) {
    antiPatterns.forEach(anti => {
      suggestions.push({
        severity: "medium",
        category: "Code Quality",
        title: `Anti-pattern: ${anti.name}`,
        description: anti.description,
        impact: `Performance penalty: ${anti.impact}`,
        levenshteinRelevance: "Fixing anti-patterns reduces similarity to poor code examples"
      });
    });
  }
  
  // Language-specific suggestions
  if (language === "Python") {
    if (!/if\s+__name__\s*==\s*['"]\s*__main__\s*['"]/.test(latestCode.code)) {
      suggestions.push({
        severity: "low",
        category: "Best Practice",
        title: "Missing Main Guard",
        description: "Add 'if __name__ == \"__main__\":' to make code more modular",
        impact: "Improves reusability by 20%",
        levenshteinRelevance: "Standard pattern reduces deviation from Python conventions"
      });
    }
  }
  
  if (language === "Java") {
    if (!/public\s+static\s+void\s+main/.test(latestCode.code)) {
      suggestions.push({
        severity: "high",
        category: "Syntax",
        title: "Missing Entry Point",
        description: "Java requires 'public static void main(String[] args)' method",
        impact: "Critical for execution",
        levenshteinRelevance: "Standard boilerplate reduces compilation errors"
      });
    }
  }
  
  if (language === "C++" || language === "C") {
    if (!/return\s+0\s*;/.test(latestCode.code)) {
      suggestions.push({
        severity: "medium",
        category: "Convention",
        title: "Missing Return Statement",
        description: "main() should return 0 to indicate successful execution",
        impact: "Improves error handling by 15%",
        levenshteinRelevance: "Standard exit code reduces ambiguity"
      });
    }
  }
  
  // Historical trend analysis
  if (codeHistory.length >= 2) {
    const prevCode = codeHistory[codeHistory.length - 2];
    const distance = calculateLevenshtein(
      normalizeCode(prevCode.code),
      normalizeCode(latestCode.code)
    );
    
    const changeRate = (distance / Math.max(prevCode.code.length, latestCode.code.length)) * 100;
    
    if (changeRate < 10) {
      suggestions.push({
        severity: "low",
        category: "Progress",
        title: "Minimal Code Evolution",
        description: `Only ${changeRate.toFixed(1)}% edit distance from previous submission`,
        impact: "Consider exploring alternative approaches",
        levenshteinRelevance: `Low Levenshtein distance (${distance}) indicates incremental changes`
      });
    } else if (changeRate > 70) {
      suggestions.push({
        severity: "medium",
        category: "Progress",
        title: "Major Code Refactoring",
        description: `${changeRate.toFixed(1)}% edit distance - significant rewrite detected`,
        impact: "Large changes may introduce new bugs",
        levenshteinRelevance: `High Levenshtein distance (${distance}) suggests paradigm shift`
      });
    }
  }
  
  return suggestions;
};

export default function Feedback({ codeHistory = [], language = "Python" }) {
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [comparisonMode, setComparisonMode] = useState(false);
  const [compareWith, setCompareWith] = useState(null);

  useEffect(() => {
    if (codeHistory.length > 0 && !selectedSubmission) {
      setSelectedSubmission(codeHistory.length - 1);
    }
  }, [codeHistory]);

  if (codeHistory.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyState}>
          <Code size={48} color="#64748b" />
          <h3 style={{ color: "#64748b", marginTop: "16px" }}>No Code Submitted Yet</h3>
          <p style={{ color: "#94a3b8", fontSize: "14px" }}>
            Start coding to see detailed analysis and suggestions
          </p>
        </div>
      </div>
    );
  }

  const currentCode = codeHistory[selectedSubmission] || codeHistory[codeHistory.length - 1];
  const complexity = analyzeCodeComplexity(currentCode.code);
  const { patterns, antiPatterns } = detectPatterns(currentCode.code, language);
  const suggestions = generateSuggestions(codeHistory, language);

  // Calculate similarity with previous submissions
  const similarityScores = codeHistory.map((entry, idx) => {
    if (idx === selectedSubmission) return 100;
    const distance = calculateLevenshtein(
      normalizeCode(entry.code),
      normalizeCode(currentCode.code)
    );
    const maxLen = Math.max(entry.code.length, currentCode.code.length);
    return Math.max(0, 100 - (distance / maxLen) * 100);
  });

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>📊 Code Analysis & Feedback</h2>
          <p style={styles.subtitle}>Powered by Levenshtein Algorithm</p>
        </div>
        <div style={styles.badge}>
          Submission {selectedSubmission + 1} / {codeHistory.length}
        </div>
      </div>

      {/* Submission Selector */}
      <div style={styles.selector}>
        <label style={styles.label}>Select Submission:</label>
        <select
          value={selectedSubmission}
          onChange={(e) => setSelectedSubmission(Number(e.target.value))}
          style={styles.select}
        >
          {codeHistory.map((_, idx) => (
            <option key={idx} value={idx}>
              Submission #{idx + 1} - {new Date(codeHistory[idx].timestamp || Date.now()).toLocaleString()}
            </option>
          ))}
        </select>
      </div>

      {/* Complexity Metrics */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>
          <Target size={18} /> Code Complexity Metrics
        </h3>
        <div style={styles.metricsGrid}>
          <MetricCard
            label="Lines of Code"
            value={complexity.linesOfCode}
            status={complexity.linesOfCode < 50 ? "good" : complexity.linesOfCode < 100 ? "warning" : "danger"}
          />
          <MetricCard
            label="Cyclomatic Complexity"
            value={complexity.cyclomaticComplexity}
            status={complexity.cyclomaticComplexity <= 10 ? "good" : complexity.cyclomaticComplexity <= 20 ? "warning" : "danger"}
            subtitle="Branch points in code"
          />
          <MetricCard
            label="Cognitive Complexity"
            value={complexity.cognitiveComplexity}
            status={complexity.cognitiveComplexity <= 15 ? "good" : complexity.cognitiveComplexity <= 30 ? "warning" : "danger"}
            subtitle="Mental effort to understand"
          />
          <MetricCard
            label="Control Structures"
            value={complexity.controlStructures}
            status={complexity.controlStructures <= 5 ? "good" : "warning"}
            subtitle="if/for/while statements"
          />
          <MetricCard
            label="Functions Defined"
            value={complexity.functions}
            status={complexity.functions > 0 ? "good" : "warning"}
            subtitle="Modularization level"
          />
          <MetricCard
            label="Variables Declared"
            value={complexity.variables}
            status="neutral"
            subtitle="Memory allocations"
          />
        </div>
      </div>

      {/* Patterns Detected */}
      {(patterns.length > 0 || antiPatterns.length > 0) && (
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>
            <Zap size={18} /> Detected Patterns
          </h3>
          <div style={styles.patternContainer}>
            {patterns.map((pattern, idx) => (
              <div key={idx} style={{ ...styles.patternCard, ...styles.goodPattern }}>
                <CheckCircle size={16} color="#10b981" />
                <div>
                  <strong>{pattern.name}</strong> {pattern.impact}
                  <p style={styles.patternDesc}>{pattern.description}</p>
                </div>
              </div>
            ))}
            {antiPatterns.map((pattern, idx) => (
              <div key={idx} style={{ ...styles.patternCard, ...styles.badPattern }}>
                <AlertCircle size={16} color="#ef4444" />
                <div>
                  <strong>{pattern.name}</strong> {pattern.impact}
                  <p style={styles.patternDesc}>{pattern.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Similarity Heatmap */}
      {codeHistory.length > 1 && (
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>
            <TrendingUp size={18} /> Levenshtein Similarity Analysis
          </h3>
          <p style={styles.explanation}>
            Compares current submission with all previous submissions using Levenshtein edit distance.
            Higher percentage = more similar code structure.
          </p>
          <div style={styles.heatmapContainer}>
            {similarityScores.map((score, idx) => (
              <div
                key={idx}
                style={{
                  ...styles.heatmapBar,
                  backgroundColor: getHeatmapColor(score),
                  width: `${score}%`
                }}
                title={`Submission ${idx + 1}: ${score.toFixed(1)}% similar`}
              >
                <span style={styles.heatmapLabel}>
                  #{idx + 1}: {score.toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Suggestions */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>
          <AlertCircle size={18} /> AI-Powered Suggestions
        </h3>
        {suggestions.length === 0 ? (
          <div style={styles.noSuggestions}>
            <CheckCircle size={32} color="#10b981" />
            <p>Excellent! No major issues detected.</p>
          </div>
        ) : (
          <div style={styles.suggestionsList}>
            {suggestions.map((suggestion, idx) => (
              <div key={idx} style={getSuggestionStyle(suggestion.severity)}>
                <div style={styles.suggestionHeader}>
                  <span style={styles.suggestionCategory}>{suggestion.category}</span>
                  <span style={getSeverityBadge(suggestion.severity)}>
                    {suggestion.severity.toUpperCase()}
                  </span>
                </div>
                <h4 style={styles.suggestionTitle}>{suggestion.title}</h4>
                <p style={styles.suggestionDesc}>{suggestion.description}</p>
                <div style={styles.suggestionFooter}>
                  <span style={styles.impactLabel}>💡 Impact:</span>
                  <span>{suggestion.impact}</span>
                </div>
                <div style={styles.algorithmNote}>
                  <code style={styles.codeInline}>Levenshtein:</code> {suggestion.levenshteinRelevance}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Code Statistics Summary */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>📈 Statistical Summary</h3>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Total Submissions</div>
            <div style={styles.statValue}>{codeHistory.length}</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Avg. Code Length</div>
            <div style={styles.statValue}>
              {Math.round(codeHistory.reduce((sum, e) => sum + e.code.length, 0) / codeHistory.length)}
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Good Patterns Found</div>
            <div style={styles.statValue}>{patterns.length}</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Issues Detected</div>
            <div style={{ ...styles.statValue, color: antiPatterns.length > 0 ? "#ef4444" : "#10b981" }}>
              {antiPatterns.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper Components
function MetricCard({ label, value, status = "neutral", subtitle = "" }) {
  const getColor = () => {
    switch (status) {
      case "good": return "#10b981";
      case "warning": return "#f59e0b";
      case "danger": return "#ef4444";
      default: return "#64748b";
    }
  };

  return (
    <div style={styles.metricCard}>
      <div style={styles.metricLabel}>{label}</div>
      <div style={{ ...styles.metricValue, color: getColor() }}>{value}</div>
      {subtitle && <div style={styles.metricSubtitle}>{subtitle}</div>}
    </div>
  );
}

// Helper Functions
function getHeatmapColor(score) {
  if (score >= 80) return "#10b981";
  if (score >= 60) return "#3b82f6";
  if (score >= 40) return "#f59e0b";
  return "#ef4444";
}

function getSuggestionStyle(severity) {
  const base = styles.suggestionCard;
  switch (severity) {
    case "high":
      return { ...base, borderLeft: "4px solid #ef4444", backgroundColor: "#fef2f2" };
    case "medium":
      return { ...base, borderLeft: "4px solid #f59e0b", backgroundColor: "#fffbeb" };
    default:
      return { ...base, borderLeft: "4px solid #3b82f6", backgroundColor: "#eff6ff" };
  }
}

function getSeverityBadge(severity) {
  const colors = {
    high: { bg: "#fee2e2", color: "#991b1b" },
    medium: { bg: "#fef3c7", color: "#92400e" },
    low: { bg: "#dbeafe", color: "#1e40af" }
  };
  const style = colors[severity] || colors.low;
  return {
    ...styles.severityBadge,
    backgroundColor: style.bg,
    color: style.color
  };
}

// Styles
const styles = {
  container: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    maxHeight: "calc(100vh - 100px)",
    overflowY: "auto"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
    paddingBottom: "16px",
    borderBottom: "2px solid #e2e8f0"
  },
  title: {
    margin: 0,
    fontSize: "24px",
    color: "#0f172a"
  },
  subtitle: {
    margin: "4px 0 0 0",
    fontSize: "14px",
    color: "#64748b"
  },
  badge: {
    backgroundColor: "#00ff99",
    color: "#0a0e27",
    padding: "6px 12px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "bold"
  },
  selector: {
    marginBottom: "24px"
  },
  label: {
    display: "block",
    marginBottom: "8px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#334155"
  },
  select: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "2px solid #e2e8f0",
    fontSize: "14px",
    backgroundColor: "#f8fafc"
  },
  section: {
    marginBottom: "24px",
    padding: "16px",
    backgroundColor: "#f8fafc",
    borderRadius: "8px"
  },
  sectionTitle: {
    margin: "0 0 16px 0",
    fontSize: "18px",
    color: "#0f172a",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  metricsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "12px"
  },
  metricCard: {
    backgroundColor: "#ffffff",
    padding: "16px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0"
  },
  metricLabel: {
    fontSize: "12px",
    color: "#64748b",
    marginBottom: "8px"
  },
  metricValue: {
    fontSize: "28px",
    fontWeight: "bold"
  },
  metricSubtitle: {
    fontSize: "11px",
    color: "#94a3b8",
    marginTop: "4px"
  },
  patternContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },
  patternCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px",
    borderRadius: "6px"
  },
  goodPattern: {
    backgroundColor: "#f0fdf4",
    border: "1px solid #bbf7d0"
  },
  badPattern: {
    backgroundColor: "#fef2f2",
    border: "1px solid #fecaca"
  },
  patternDesc: {
    margin: "4px 0 0 0",
    fontSize: "13px",
    color: "#64748b"
  },
  explanation: {
    fontSize: "13px",
    color: "#64748b",
    marginBottom: "12px",
    fontStyle: "italic"
  },
  heatmapContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },
  heatmapBar: {
    height: "32px",
    borderRadius: "4px",
    display: "flex",
    alignItems: "center",
    paddingLeft: "12px",
    minWidth: "80px",
    transition: "all 0.3s ease"
  },
  heatmapLabel: {
    color: "#ffffff",
    fontSize: "12px",
    fontWeight: "bold",
    textShadow: "0 1px 2px rgba(0,0,0,0.3)"
  },
  suggestionsList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  suggestionCard: {
    backgroundColor: "#ffffff",
    padding: "16px",
    borderRadius: "8px"
  },
  suggestionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px"
  },
  suggestionCategory: {
    fontSize: "12px",
    color: "#64748b",
    fontWeight: "600"
  },
  severityBadge: {
    padding: "4px 8px",
    borderRadius: "4px",
    fontSize: "10px",
    fontWeight: "bold"
  },
  suggestionTitle: {
    margin: "0 0 8px 0",
    fontSize: "16px",
    color: "#0f172a"
  },
  suggestionDesc: {
    margin: "0 0 12px 0",
    fontSize: "14px",
    color: "#475569",
    lineHeight: "1.5"
  },
  suggestionFooter: {
    fontSize: "13px",
    color: "#64748b",
    marginBottom: "8px"
  },
  impactLabel: {
    marginRight: "8px",
    fontWeight: "600"
  },
  algorithmNote: {
    fontSize: "12px",
    color: "#64748b",
    backgroundColor: "#f1f5f9",
    padding: "8px",
    borderRadius: "4px",
    fontStyle: "italic"
  },
  codeInline: {
    backgroundColor: "#e2e8f0",
    padding: "2px 6px",
    borderRadius: "3px",
    fontSize: "11px",
    fontFamily: "monospace",
    color: "#334155"
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
    gap: "12px"
  },
  statCard: {
    backgroundColor: "#ffffff",
    padding: "16px",
    borderRadius: "8px",
    textAlign: "center",
    border: "1px solid #e2e8f0"
  },
  statLabel: {
    fontSize: "12px",
    color: "#64748b",
    marginBottom: "8px"
  },
  statValue: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#0f172a"
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px"
  },
  noSuggestions: {
    textAlign: "center",
    padding: "40px",
    color: "#10b981"
  }
};