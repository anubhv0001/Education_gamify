import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
export default function QuizPlayer({ quiz, onFinish }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(quiz?.timeLimit || 15);

  useEffect(() => {
    setTime(quiz?.timeLimit || 15);
    setIndex(0);
    setSelected(null);
    setScore(0);
  }, [quiz?.id]);

  useEffect(() => {
    if (!quiz) return;
    if (time <= 0) {
      handleNext();
      return;
    }
    const t = setTimeout(() => setTime(t => t - 1), 1000);
    return () => clearTimeout(t);
  }, [time]);

  if (!quiz) return null;

  const q = quiz.questions[index];

  function handleSelect(i) {
    setSelected(i);
    if (i === q.correctIndex) setScore(s => s + 1);
    setTimeout(handleNext, 700);
  }

  function handleNext() {
    if (index + 1 < quiz.questions.length) {
      setIndex(index + 1);
      setSelected(null);
      setTime(quiz.timeLimit || 15);
    } else {
      onFinish(score);
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4">
      <div className="flex justify-between items-center mb-3">
        <div className="text-sm text-gray-500">Q {index + 1}/{quiz.questions.length}</div>
        <div className="text-sm">⏱ {time}s</div>
      </div>
      <h3 className="text-lg font-semibold mb-4">{q.text}</h3>
      <div className="grid gap-3">
        {q.choices.map((c, i) => {
          const base = "p-3 rounded-lg text-left";
          let style = "bg-gray-100 dark:bg-slate-700 hover:bg-gray-200";
          if (selected !== null) {
            if (i === q.correctIndex) style = "bg-green-400 text-white";
            else if (i === selected) style = "bg-red-400 text-white";
            else style = "bg-gray-200";
          }
          return (
            <button key={i} onClick={() => selected === null && handleSelect(i)} className={`${base} ${style}`}>
              {c}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
