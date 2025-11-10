import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function ProgressChart() {
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;

  useEffect(() => {
    const fetchProgress = async () => {
      if (!user) return;

      try {
        const q = query(
          collection(db, "quizResults"),
          where("userId", "==", user.uid)
        );
        const querySnapshot = await getDocs(q);

        const data = querySnapshot.docs.map((doc) => {
          const result = doc.data();
          return {
            quiz: result.quizName || "Unknown Quiz",
            score: result.score || 0,
            date: result.date || "N/A",
          };
        });

        const sorted = data.sort((a, b) =>
          new Date(a.date) - new Date(b.date)
        );

        setProgressData(sorted);
      } catch (error) {
        console.error("Error fetching progress:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, [user]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh] text-lg text-gray-600">
        Loading progress...
      </div>
    );
  }

  if (progressData.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-[60vh] text-gray-600">
        <p>No quiz progress found yet.</p>
        <p className="text-sm text-gray-400">Take a quiz to start tracking your progress!</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4 text-center">
        📈 Your Quiz Progress
      </h1>

      <div className="bg-white shadow-lg rounded-2xl p-4">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={progressData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="quiz" />
            <YAxis domain={[0, 100]} />
            <Tooltip
              formatter={(value) => [`Score: ${value}`, ""]}
              labelFormatter={(label) => `Quiz: ${label}`}
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#4F46E5"
              strokeWidth={3}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 text-center text-gray-600">
        Keep learning! Each quiz you complete will appear here with your score history.
      </div>
    </div>
  );
}
