/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

interface GridOverlayProps {
  isTransitioning: boolean;
}

export default function GridOverlay({ isTransitioning }: GridOverlayProps) {
  const bars = Array.from({ length: 12 });

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center">
      <div className="relative flex h-full w-full justify-between px-4">
        {bars.map((_, i) => (
          <motion.div
            key={`v-bar-${i}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: "100%", 
              opacity: 1,
              x: isTransitioning ? (i < bars.length / 2 ? -1000 : 1000) : 0
            }}
            transition={{ 
              height: { duration: 1.5, delay: 0.5 + i * 0.05, ease: "circOut" },
              opacity: { duration: 1, delay: 0.8 },
              x: { duration: 1.2, ease: [0.76, 0, 0.24, 1] }
            }}
            className="w-[2px] bg-white/10 backdrop-blur-[2px]"
          />
        ))}
      </div>
      
      <div className="absolute inset-0 flex flex-col justify-between py-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`h-bar-${i}`}
            initial={{ width: 0, opacity: 0 }}
            animate={{ 
              width: "100%", 
              opacity: 1,
              y: isTransitioning ? (i < 4 ? -1000 : 1000) : 0
            }}
            transition={{ 
              width: { duration: 1.5, delay: 0.7 + i * 0.05, ease: "circOut" },
              opacity: { duration: 1, delay: 1 },
              y: { duration: 1.2, ease: [0.76, 0, 0.24, 1] }
            }}
            className="h-[2px] bg-white/10 backdrop-blur-[2px]"
          />
        ))}
      </div>
    </div>
  );
}
