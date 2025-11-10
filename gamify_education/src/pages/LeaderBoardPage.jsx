import React from "react";
import Leaderboard from "../features/Leaderboard";
import { db } from "../firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

export default function LeaderboardsPage() {
  return (
    <div className="container py-10">
      <h2 className="text-2xl font-semibold mb-4">Leaderboard</h2>
      <Leaderboard />
    </div>
  );
}
