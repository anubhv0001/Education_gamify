import { db } from "../firebase/config";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";

export async function fetchQuizzes() {
  const snap = await getDocs(collection(db, "quizzes"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function fetchQuizById(id) {
  const d = await getDoc(doc(db, "quizzes", id));
  if (!d.exists()) throw new Error("Quiz not found");
  return { id: d.id, ...d.data() };
}
