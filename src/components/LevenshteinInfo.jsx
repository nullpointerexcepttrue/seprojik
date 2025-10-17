// components/LevenshteinInfo.jsx
import React from "react";

function LevenshteinInfo() {
  return (
    <section className="info-card animated">
      <h2>🤖 Why Levenshtein?</h2>
      <p className="mini">
        Levenshtein distance measures the <strong>minimum edits</strong> to
        match two code strings—perfect for spotting typos or small syntax errors.
      </p>

      <h3>Complexity</h3>
      <p className="mini">O(n × m) | Handles insert, delete, substitute</p>

      <h3>Quantitative Scale</h3>
      <table className="bench-table mini">
        <thead>
          <tr>
            <th>Distance</th>
            <th>Similarity %</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>0</td><td>100%</td><td>Exact ✅</td></tr>
          <tr><td>1–3</td><td>90–99%</td><td>Minor edits</td></tr>
          <tr><td>4–6</td><td>75–89%</td><td>Moderate ⚠️</td></tr>
          <tr><td>7+</td><td>{"<75%"}</td><td>Major fix ❌</td></tr>
        </tbody>
      </table>

      <style jsx>{`
        .animated { animation: popIn 0.6s ease-in-out; transform-origin: top; }
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.9) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </section>
  );
}

export default LevenshteinInfo;
