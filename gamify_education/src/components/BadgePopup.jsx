import React from "react";
import { motion } from "framer-motion";

export default function BadgePopup({ badge, onClose }) {
  if (!badge) return null;
  return (
    <motion.div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div className="bg-white dark:bg-slate-800 p-6 rounded-xl text-center shadow" initial={{ scale: 0.6 }} animate={{ scale: 1 }}>
        <h3 className="text-xl font-bold mb-2">🎉 New Badge Unlocked!</h3>
        <img src={badge.icon || "/assets/badge1.png"} alt="badge" className="mx-auto w-24 h-24" />
        <p className="mt-3">{badge.title}</p>
        <button onClick={onClose} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">Close</button>
      </motion.div>
    </motion.div>
  );
}
