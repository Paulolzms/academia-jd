import React, { createContext, useContext, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const StackingCardsContext = createContext(null);

export default function StackingCards({
  children,
  totalCards,
  scaleMultiplier = 0.04,
  className = "",
}) {
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <StackingCardsContext.Provider
      value={{ totalCards, scaleMultiplier, progress: scrollYProgress }}
    >
      <div ref={container} className={`relative w-full ${className}`}>
        {children}
      </div>
    </StackingCardsContext.Provider>
  );
}

export function StackingCardItem({ children, index, className = "" }) {
  const context = useContext(StackingCardsContext);
  if (!context) {
    throw new Error("StackingCardItem deve estar dentro de <StackingCards>");
  }
  const { totalCards, scaleMultiplier, progress } = context;

  const scale = useTransform(
    progress,
    [index / totalCards, 1],
    [1, 1 - (totalCards - index) * scaleMultiplier]
  );

  const topOffset = 120 + index * 60;

  return (
    <div
      className={`sticky flex items-center justify-center ${className}`}
      style={{ top: `${topOffset}px` }}
    >
      <motion.div style={{ scale }} className="relative w-full origin-top">
        {children}
      </motion.div>
    </div>
  );
}