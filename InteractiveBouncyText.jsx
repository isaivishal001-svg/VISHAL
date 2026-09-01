import React from "react";
import { motion } from "framer-motion";

/**
 * InteractiveBouncyText Component (React + Tailwind CSS + Framer Motion)
 * 
 * Features:
 * - Individual letter hover/touch responsiveness
 * - Spring bounce easing physics (scale 1.5x–1.7x with smooth return)
 * - Dynamic cycling color shifts (Electric Blue, Purple, Teal, Pink, Amber)
 * - Matching neon glow / text-shadow effect
 * - Mobile touch/tap and desktop mouse support
 * - Isolated animation: neighboring letters are completely unaffected
 */

const COLOR_VARIANTS = [
  {
    color: "#38bdf8", // Electric Blue
    glow: "0 0 16px rgba(56, 189, 248, 0.9), 0 0 32px rgba(56, 189, 248, 0.5)",
  },
  {
    color: "#a855f7", // Cyber Purple
    glow: "0 0 16px rgba(168, 85, 247, 0.9), 0 0 32px rgba(168, 85, 247, 0.5)",
  },
  {
    color: "#14b8a6", // Vibrant Teal
    glow: "0 0 16px rgba(20, 184, 166, 0.9), 0 0 32px rgba(20, 184, 166, 0.5)",
  },
  {
    color: "#ec4899", // Neon Pink
    glow: "0 0 16px rgba(236, 72, 153, 0.9), 0 0 32px rgba(236, 72, 153, 0.5)",
  },
  {
    color: "#fbbf24", // Electric Amber
    glow: "0 0 16px rgba(251, 191, 36, 0.9), 0 0 32px rgba(251, 191, 36, 0.5)",
  },
];

export const InteractiveBouncyText = ({
  text = "Isai Vishal",
  className = "",
  baseColor = "text-white",
  scaleAmount = 1.6,
}) => {
  const words = text.split(" ");
  let globalIndex = 0;

  return (
    <div
      className={`inline-flex flex-wrap items-baseline select-none cursor-default ${className}`}
    >
      {words.map((word, wordIndex) => (
        <React.Fragment key={wordIndex}>
          <span className="inline-flex whitespace-nowrap">
            {word.split("").map((char, charIndex) => {
              const variant = COLOR_VARIANTS[globalIndex % COLOR_VARIANTS.length];
              globalIndex++;

              return (
                <motion.span
                  key={`${wordIndex}-${charIndex}`}
                  className={`inline-block origin-bottom font-bold transition-colors duration-300 ${baseColor}`}
                  whileHover={{
                    scale: scaleAmount,
                    y: -8,
                    color: variant.color,
                    textShadow: variant.glow,
                    zIndex: 10,
                  }}
                  whileTap={{
                    scale: scaleAmount,
                    y: -8,
                    color: variant.color,
                    textShadow: variant.glow,
                    zIndex: 10,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 15,
                    mass: 0.8,
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
          {/* Preserves space between words */}
          {wordIndex < words.length - 1 && (
            <span className="inline-block w-[0.35em]">&nbsp;</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default InteractiveBouncyText;
