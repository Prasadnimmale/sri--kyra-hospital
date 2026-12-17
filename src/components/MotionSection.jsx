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
        y: 26,
        clipPath: "inset(28px 10px 0px 10px round 24px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: "inset(0px 0px 0px 0px round 0px)",
      }}
      viewport={{ once: true, amount: "some", margin: "0px 0px 140px 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}
