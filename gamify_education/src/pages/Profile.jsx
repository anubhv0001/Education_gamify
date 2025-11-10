import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import { doc, getDoc, query, collection, where, getDocs, orderBy, limit } from "firebase/firestore";
import Loader from "../components/Loader";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";


export default function Profile() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [userDoc, setUserDoc] = useState(null);
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      if (!user) { setLoading(false); return; }
      try {
        const ref = doc(db, "users", user.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) setUserDoc(snap.data());
        const q = query(collection(db, "attempts"), where("userId", "==", user.uid), orderBy("createdAt", "desc"), limit(10));
        const s = await getDocs(q);
        setAttempts(s.docs.map(d => ({ id: d.id, ...d.data() })).reverse());
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [user]);

  if (!user) return <div className="container py-10">Please login to view profile.</div>;
  if (loading) return <Loader />;

  const chartData = attempts.map((a, i) => ({ name: `A${i+1}`, score: a.score }));

  return (
    <div className="container py-10">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow flex gap-4 items-center">
        <img src={user.photoURL || "/assets/avatar.png"} alt="avatar" className="w-20 h-20 rounded-full" />
        <div>
          <h3 className="text-xl font-semibold">{user.displayName || user.email}</h3>
          <p className="text-sm text-gray-500">{user.email}</p>
          <p className="mt-2">Points: <strong>{userDoc?.points || 0}</strong></p>
        </div>
      </div>

      <div className="mt-6 bg-white dark:bg-slate-800 p-6 rounded-lg shadow">
        <h4 className="font-semibold mb-3">Recent Attempts</h4>
        {attempts.length === 0 ? <p className="text-sm text-gray-500">No attempts yet</p> : (
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="mt-6 bg-white dark:bg-slate-800 p-6 rounded-lg shadow">
        <h4 className="font-semibold mb-3">Badges</h4>
        <div className="flex gap-3 flex-wrap">
          {(userDoc?.badges || []).length === 0 ? <p className="text-sm text-gray-500">No badges yet.</p> : (
            userDoc.badges.map((b, i) => (
              <div key={i} className="flex flex-col items-center p-3 border rounded">
                <img src={b.icon || "/assets/badge1.png"} alt={b.title} className="w-12 h-12" />
                <span className="text-xs mt-2">{b.title}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
