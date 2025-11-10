import React, { useEffect, useState } from "react";
import { db } from "../../firebase/config";
import { collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";

export default function Leaderboard() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "users"), orderBy("points", "desc"), limit(20));
    const unsub = onSnapshot(q, snap => {
      setPlayers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  return (
    <div>
      <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow">
        {players.map((p, idx) => (
          <div key={p.id} className="flex items-center justify-between p-2 border-b last:border-b-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center">{idx+1}</div>
              <div>
                <div className="font-semibold">{p.name || p.email}</div>
                <div className="text-xs text-gray-500">{p.email}</div>
              </div>
            </div>
            <div className="font-bold">{p.points || 0} pts</div>
          </div>
        ))}
      </div>
    </div>
  );
}
