"use client";

import { motion } from "framer-motion";

export default function MotionSection({
  children,
  className = "",
  id,
  delay = 0,
}) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{
        opacity: 0,
        y: 42,
        clipPath: "inset(10% 0% 0% 0% round 24px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0% 0% 0% round 0px)",
      }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.section>
  );
}
