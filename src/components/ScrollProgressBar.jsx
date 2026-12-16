"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        background: "linear-gradient(90deg, #0B5ED7 0%, #38BDF8 60%, #16A34A 100%)",
        transformOrigin: "0% 50%",
        scaleX,
        zIndex: 200,
        pointerEvents: "none",
      }}
    />
  );
}
