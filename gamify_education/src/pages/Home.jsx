import React from "react";
import QuizList from "../features/quizzes/QuizList";

export default function Home() {
  return (
    <div className="container py-10">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-8 mb-8">
        <h1 className="text-3xl font-bold">EduGamify</h1>
        <p className="mt-2">Learn, compete, and earn badges — make studying fun.</p>
      </header>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Available Quizzes</h2>
        <QuizList />
      </section>
    </div>
  );
}
