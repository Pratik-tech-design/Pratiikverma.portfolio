/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

interface ExploreButtonProps {
  onClick: () => void;
}

export default function ExploreButton({ onClick }: ExploreButtonProps) {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      transition={{ delay: 2.2, duration: 0.8, type: "spring", bounce: 0.5 }}
      className="absolute bottom-[120px] left-1/2 z-40"
      style={{ width: "min(685px, 90vw)" }}
    >
      <motion.button
        id="explore-btn"
        onClick={onClick}
        animate={{
          y: [0, -4, 0],
        }}
        transition={{
          y: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="animate-spring-bounce group relative cursor-pointer outline-none flex items-center justify-center"
        style={{
          width: "100%",
          height: "auto",
          minHeight: "98px",
          borderRadius: "16px",
          backgroundColor: "#f26d00",
          border: "none",
          position: "relative",
          padding: "14px 40px",
          transformOrigin: "bottom center",
          boxShadow: "0 9px 0 #b35000, 0 14px 12px rgba(0, 0, 0, 0.25)",
        }}
      >
        {/* Typography */}
        <span 
          className="text-[32px] md:text-[48px]"
          style={{
            fontFamily: '"Nunito", "Comic Sans MS", sans-serif',
            fontWeight: "bold",
            color: "#FFFFFF",
            textAlign: "center",
            userSelect: "none",
            WebkitUserSelect: "none",
          }}
        >
          Explore Thoughtful Design
        </span>

      </motion.button>
    </motion.div>
  );
}
