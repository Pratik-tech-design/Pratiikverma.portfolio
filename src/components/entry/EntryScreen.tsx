/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import GridOverlay from "./GridOverlay";
import SecurityGuard from "./SecurityGuard";
import SpeechBubble from "./SpeechBubble";
import ExploreButton from "./ExploreButton";
import GrainLayer from "../ui/GrainLayer";
import { useSoundEffects } from "../../hooks/useSoundEffects";
import AccessibilityIndicator from "../ui/AccessibilityIndicator";

interface EntryScreenProps {
  onEnter: () => void;
  bgImageUrl: string;
}

export default function EntryScreen({ onEnter, bgImageUrl }: EntryScreenProps) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { playGateOpen, playClick, startAmbient } = useSoundEffects();

  useEffect(() => {
    // Start ambient on mount (might be blocked until first click)
    const handleFirstClick = () => {
      startAmbient();
      window.removeEventListener("click", handleFirstClick);
    };
    window.addEventListener("click", handleFirstClick);
    return () => window.removeEventListener("click", handleFirstClick);
  }, []);

  const handleEnter = () => {
    playClick();
    playGateOpen();
    setIsTransitioning(true);
    // Wait for cinematic gate opening animation before calling onEnter
    setTimeout(() => {
      onEnter();
    }, 1500); 
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black flex flex-col items-center justify-center">
      <GrainLayer />
      <AccessibilityIndicator />
      
      {/* Floating Circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden h-full w-full">
         <motion.div 
           animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-white/5 blur-3xl" 
         />
         <motion.div 
           animate={{ x: [0, -40, 0], y: [0, 60, 0] }}
           transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
           className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-brand-orange/5 blur-3xl" 
         />
      </div>
      
      {/* Background with cinematic fade and slight zoom */}
      <motion.div
        animate={{ 
          scale: isTransitioning ? 2 : 1.05,
          opacity: isTransitioning ? 0 : 0.6,
          filter: isTransitioning ? "blur(20px)" : "blur(2px)"
        }}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 z-0"
      >
        <img 
          src={bgImageUrl} 
          alt="NIT Raipur Gate" 
          className="h-full w-full object-cover grayscale brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80" />
      </motion.div>

      {/* Grid Overlay (Prison Bars) */}
      <GridOverlay isTransitioning={isTransitioning} />

      {/* Content Layer */}
      <AnimatePresence>
        {!isTransitioning && (
          <motion.div 
            exit={{ scale: 0.8, opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
            className="relative z-20 flex flex-col items-center justify-center h-full w-full"
          >
            <SecurityGuard />
            <SpeechBubble />
            <ExploreButton onClick={handleEnter} />
            
            {/* Micro-text */}
             <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 3, duration: 1 }}
              className="absolute bottom-6 font-display text-[10px] tracking-[0.3em] uppercase opacity-40"
            >
              Thoughtful experiences begin with inclusion.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Orange Light Sweep on Transition */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isTransitioning ? { scaleX: 1, opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2, ease: "circIn" }}
        className="absolute inset-0 z-50 bg-brand-orange/40 origin-left pointer-events-none"
      />
    </div>
  );
}
