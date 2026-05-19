/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import Lottie from "lottie-react";
import cloudData from "../../assets/Cloud.json";

export default function SpeechBubble() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, x: "-50%", y: 50 }}
      animate={{ scale: 1, opacity: 1, x: "-50%", y: 0 }}
      transition={{ delay: 1.8, duration: 0.6, type: "spring" }}
      className="absolute top-[12%] md:top-[5%] left-[70%] z-40 w-[30vw] max-w-[250px] md:max-w-[450px] lg:max-w-[550px]"
    >
      <div className="relative aspect-[589/448] flex items-center justify-center">
        {/* Cloud Background Asset */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <Lottie 
            animationData={cloudData} 
            loop={true} 
            autoplay={true} 
            className="w-full h-full object-contain" 
          />
        </div>

      </div>
    </motion.div>
  );
}
