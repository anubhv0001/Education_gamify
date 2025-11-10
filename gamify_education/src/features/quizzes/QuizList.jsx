import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { db } from "../../firebase/config";
import { collection, getDocs } from "firebase/firestore";
import Loader from "../../components/Loader";

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const snap = await getDocs(collection(db, "quizzes"));
        setQuizzes(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error("fetch quizzes error", err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {quizzes.map(q => (
        <Link to={`/play/${q.id}`} key={q.id} className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow hover:shadow-lg transition">
          <h3 className="text-lg font-semibold">{q.title}</h3>
          <p className="text-sm text-gray-500">Subject: {q.subject} • {q.questions?.length || 0} Questions</p>
        </Link>
      ))}
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { db } from "../../firebase/config";
import { collection, getDocs } from "firebase/firestore";
import Loader from "../../components/Loader";

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const snap = await getDocs(collection(db, "quizzes"));
        setQuizzes(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error("fetch quizzes error", err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {quizzes.map(q => (
        <Link to={`/play/${q.id}`} key={q.id} className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow hover:shadow-lg transition">
          <h3 className="text-lg font-semibold">{q.title}</h3>
          <p className="text-sm text-gray-500">Subject: {q.subject} • {q.questions?.length || 0} Questions</p>
        </Link>
      ))}
    </div>
  );
}
