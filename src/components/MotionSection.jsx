"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function MotionSection({
  children,
  className = "",
  id,
  delay = 0,
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <motion.section
      id={id}
      className={className}
      initial={
        isMobile
          ? {
              opacity: 0,
              x: 40,
              clipPath: "inset(0px 0px 0px 28px round 20px)",
            }
          : {
              opacity: 0,
              y: 26,
              clipPath: "inset(28px 10px 0px 10px round 24px)",
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        clipPath: "inset(0px 0px 0px 0px round 0px)",
      }}
      viewport={{ once: true, amount: "some", margin: "0px 0px 140px 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}
