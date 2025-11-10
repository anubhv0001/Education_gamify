import { db } from "../firebase/config";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { serverTimestamp } from "firebase/firestore";

export async function awardBadgeToUser(uid, badge) {
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);
  const user = snap.exists() ? snap.data() : null;
  if (!user) return;
  const badges = user.badges || []; 

  
  if (badges.some(b => b.id === badge.id)) return;
  badges.push({ ...badge, unlockedAt: serverTimestamp() });
  await setDoc(ref, { ...user, badges }, { merge: true });
  return badge;
}
