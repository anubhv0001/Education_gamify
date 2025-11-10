import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import QuizPlayer from "../features/quizzes/QuizPlayer";
import QuizResult from "../features/quizzes/QuizResult";
import Loader from "../components/Loader";
import { fetchQuizById } from "../services/quizService";
import { evaluateScore } from "../utils/scoring";
import { useAuth } from "../context/AuthContext";
import { addPointsToUser, ensureUserExists } from "../services/userService";
import { awardBadgeToUser } from "../services/badgeService";
import BadgePopup from "../components/BadgePopup";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import { db } from "../firebase";
import { addDoc, collection } from "firebase/firestore";



export default function PlayQuiz() {
  const { id } = useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [done, setDone] = useState(false);
  const [score, setScore] = useState(0);
  const [earnedBadge, setEarnedBadge] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const q = await fetchQuizById(id);
        setQuiz(q);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  async function handleFinish(correctCount) {
    setDone(true);
    setScore(correctCount);
    const points = evaluateScore({ correctCount, total: quiz.questions.length, difficulty: quiz.difficulty });

    await addDoc(collection(db, "attempts"), {
      userId: user?.uid || null,
      quizId: id,
      score: correctCount,
      total: quiz.questions.length,
      pointsAwarded: points,
      createdAt: serverTimestamp()
    });
    if (user) {
      await ensureUserExists(user);
      await addPointsToUser(user.uid, points);
    
      if (points >= 80) {
        const badge = { id: "high-score-80", title: "High Scorer (80+)", icon: "/assets/badge1.png" };
        await awardBadgeToUser(user.uid, badge);
        setEarnedBadge(badge);
      }
    }
  }

  if (loading) return <Loader />;

  if (!quiz) return <div className="container py-10">Quiz not found. <button className="ml-3" onClick={() => nav("/")}>Go home</button></div>;

  return (
    <div className="container py-10">
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow">
        <h2 className="text-xl font-semibold">{quiz.title}</h2>
        <p className="text-sm text-gray-500">{quiz.subject} • {quiz.questions.length} questions</p>

        {!done ? (
          <QuizPlayer quiz={quiz} onFinish={handleFinish} />
        ) : (
          <>
            <QuizResult score={score} total={quiz.questions.length} />
            <div className="mt-4 flex gap-3">
              <button onClick={() => nav("/")} className="px-4 py-2 bg-blue-600 text-white rounded">Home</button>
              <button onClick={() => nav("/leaderboards")} className="px-4 py-2 border rounded">Leaderboard</button>
            </div>
          </>
        )}
      </div>

      <BadgePopup badge={earnedBadge} onClose={() => setEarnedBadge(null)} />
    </div>
  );
}
