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
      initial={{ opacity: 0, scale: 0.8, x: "calc(-50% - 10px)", y: -10 }}
      animate={{ opacity: 1, scale: 1, x: "-50%", y: 0 }}
      transition={{ delay: 1.3, duration: 0.5, ease: "easeOut" }}
      className="absolute top-[12%] md:top-[5%] left-[70%] z-40 w-[50vw] min-w-[50vw] md:w-[30vw] md:min-w-[30vw] max-w-[250px] md:max-w-[450px] lg:max-w-[550px] min-h-[33vh] md:min-h-0"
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
