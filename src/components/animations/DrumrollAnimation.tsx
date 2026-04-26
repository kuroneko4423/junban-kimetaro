"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface DrumrollAnimationProps {
  order: string[];
  onComplete: () => void;
  msPerStep?: number;
}

export function DrumrollAnimation({
  order,
  onComplete,
  msPerStep = 1800,
}: DrumrollAnimationProps) {
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    if (revealedCount >= order.length) {
      const t = setTimeout(onComplete, 1200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setRevealedCount((c) => c + 1);
    }, msPerStep);
    return () => clearTimeout(t);
  }, [revealedCount, order.length, onComplete, msPerStep]);

  const isRolling = revealedCount < order.length;
  const currentName = isRolling ? order[revealedCount] : null;
  const currentRank = revealedCount + 1;

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-8 px-4 text-center">
      <div className="text-2xl font-bold text-gray-700">
        🥁 ドラムロール 🥁
      </div>

      <div className="flex h-40 w-full max-w-md items-center justify-center rounded-2xl border-4 border-indigo-300 bg-white shadow-lg">
        <AnimatePresence mode="wait">
          {isRolling && currentName ? (
            <motion.div
              key={`reveal-${revealedCount}`}
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 1.2 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-sm text-gray-500">
                {currentRank}番目は…
              </span>
              <motion.span
                initial={{ scale: 0.9 }}
                animate={{ scale: [0.95, 1.05, 1] }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold text-indigo-700"
              >
                {currentName}
              </motion.span>
            </motion.div>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-green-600"
            >
              🎉 決定! 🎉
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {order.slice(0, revealedCount).map((name, i) => (
          <motion.span
            key={`${i}-${name}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-800"
          >
            {i + 1}. {name}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
