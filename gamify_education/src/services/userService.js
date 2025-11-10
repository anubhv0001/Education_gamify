import { db } from "../firebase/config";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { serverTimestamp } from "firebase/firestore";

export async function ensureUserExists(user) {
  if (!user) return;
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      name: user.displayName || "Anonymous",
      email: user.email,
      points: 0,
      badges: [],
      createdAt: serverTimestamp()
    });
  }
}

export async function addPointsToUser(uid, pointsToAdd) {
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);
  const data = snap.exists() ? snap.data() : { points: 0, badges: [] };
  await setDoc(ref, { ...data, points: (data.points || 0) + pointsToAdd }, { merge: true });
}
