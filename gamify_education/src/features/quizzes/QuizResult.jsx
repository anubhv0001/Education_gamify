import React from "react";

export default function QuizResult({ score, total }) {
  const pct = Math.round((score / Math.max(total,1)) * 100);
  return (
    <div className="text-center p-6">
      <h2 className="text-2xl font-bold">Result</h2>
      <p className="mt-3 text-lg">You scored {score} / {total}</p>
      <p className="mt-2 text-sm text-gray-500">Accuracy: {pct}%</p>
    </div>
  );
}
