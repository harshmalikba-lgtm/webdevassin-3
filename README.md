import React from "react";

function Stats({ students }) {
  const total = students.length;
  const passed = students.filter(s => s.score >= 50).length;
  const avg =
    total === 0
      ? 0
      : Math.round(students.reduce((a, b) => a + b.score, 0) / total);

  return (
    <div className="stats">
      <div className="stat-box">TOTAL: {total}</div>
      <div className="stat-box">PASSED: {passed}</div>
      <div className="stat-box">AVG SCORE: {avg}</div>
    </div>
  );
}

export default Stats;
