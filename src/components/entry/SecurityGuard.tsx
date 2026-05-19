/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import Lottie from "lottie-react";
import guardAnimation from "../../Frame 279.json";

export default function SecurityGuard() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const headRotate = useTransform(springX, [-500, 500], [-5, 5]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = clientX - window.innerWidth / 2;
      const y = clientY - window.innerHeight / 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      initial={{ y: 200, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 1.2, ease: "backOut" }}
      className="relative z-30"
    >
      <motion.div 
        style={{ rotate: headRotate }}
        className="relative flex flex-col items-center w-[300px] md:w-[400px]"
      >
        <Lottie 
          animationData={guardAnimation} 
          loop={true} 
          autoPlay={true}
          style={{ width: "100%", height: "auto" }}
        />
      </motion.div>
    </motion.div>
  );
}

