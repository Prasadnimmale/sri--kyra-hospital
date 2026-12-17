"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function RevealCard({ children, className = "" }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <motion.article
      className={className}
      initial={
        isMobile
          ? {
              opacity: 0,
              x: 42,
              clipPath: "inset(0px 0px 0px 24px round 16px)",
            }
          : {
              opacity: 0,
              y: 24,
              clipPath: "inset(0px 0px 24px 0px round 16px)",
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        clipPath: "inset(0px 0px 0px 0px round 16px)",
      }}
      viewport={{ once: true, amount: "some", margin: "0px 0px 90px 0px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.article>
  );
}
