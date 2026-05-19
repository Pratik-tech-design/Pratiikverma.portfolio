/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function AccessibilityIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 3.5 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20"
    >
      <div className="flex gap-1">
        <div className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-pulse" />
        <div className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-pulse delay-75" />
        <div className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-pulse delay-150" />
      </div>
      <span className="font-display text-[9px] uppercase tracking-widest font-bold text-white/60">
        A11Y Protocol Active
      </span>
    </motion.div>
  );
}
