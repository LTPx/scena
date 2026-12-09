"use client";

import { motion } from "framer-motion";

const DOT_SIZE = 8;
const DOT_GAP = 8;
const DOT_STEP = DOT_SIZE + DOT_GAP;
const DOTS_VISIBLE = 7;

interface Props {
  count: number;
  active: number;
  className?: string;
}

export default function ScrollDots({ count, active, className = "" }: Props) {
  if (count < 2) return null;

  const windowWidth = DOTS_VISIBLE * DOT_STEP - DOT_GAP;

  return (
    <div
      aria-hidden
      className={`pointer-events-none overflow-hidden ${className}`}
      style={{
        width: windowWidth,
        height: DOT_SIZE,

        maskImage:
          "linear-gradient(to right, transparent, black 25%, black 75%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 25%, black 75%, transparent)",
      }}
    >
      <motion.div
        className="flex"
        style={{ gap: DOT_GAP }}
        initial={false}
        animate={{ x: windowWidth / 2 - DOT_SIZE / 2 - active * DOT_STEP }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
      >
        {Array.from({ length: count }).map((_, i) => {
          const distance = Math.abs(i - active);
          const scale =
            distance === 0
              ? 1
              : distance === 1
                ? 0.75
                : distance === 2
                  ? 0.5
                  : 0.3;

          return (
            <motion.span
              key={i}
              className="block flex-shrink-0 rounded-full"
              style={{ width: DOT_SIZE, height: DOT_SIZE }}
              initial={false}
              animate={{
                scale,
                backgroundColor:
                  distance === 0
                    ? "rgba(168,149,114,1)"
                    : "rgba(168,149,114,0.35)",
              }}
              transition={{ duration: 0.25 }}
            />
          );
        })}
      </motion.div>
    </div>
  );
}
