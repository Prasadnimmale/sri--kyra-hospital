"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollStackSection({
  children,
  zIndex = 1,
  sticky = false,
  isFirst = false,
}) {
  const ref = useRef(null);

  // 1. Entry Mask Reveal (as section scrolls into view from bottom)
  const { scrollYProgress: enterProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 30%"],
  });

  const smoothEnter = useSpring(enterProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.3,
  });

  const maskInsetX = useTransform(smoothEnter, [0, 1], isFirst ? [0, 0] : [4, 0]);
  const maskInsetTop = useTransform(smoothEnter, [0, 1], isFirst ? [0, 0] : [6, 0]);
  const maskRadius = useTransform(smoothEnter, [0, 1], isFirst ? [0, 0] : [40, 28]);

  const clipPath = useTransform(
    [maskInsetTop, maskInsetX, maskRadius],
    ([top, x, r]) =>
      isFirst
        ? "none"
        : `inset(${top.toFixed(2)}% ${x.toFixed(2)}% 0% ${x.toFixed(2)}% round ${r.toFixed(0)}px ${r.toFixed(0)}px 0px 0px)`
  );

  // 2. Exit Zoom-Out & Receding Veil (as next section stacks over it)
  const { scrollYProgress: exitProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const smoothExit = useSpring(exitProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });

  const scale = useTransform(
    smoothExit,
    sticky ? [0, 1] : [0.55, 1],
    sticky ? [1, 0.9] : [1, 0.93]
  );
  const y = useTransform(
    smoothExit,
    sticky ? [0, 1] : [0.55, 1],
    sticky ? [0, -24] : [0, -16]
  );
  const veilOpacity = useTransform(
    smoothExit,
    sticky ? [0, 1] : [0.6, 1],
    sticky ? [0, 0.14] : [0, 0.1]
  );

  return (
    <motion.div
      ref={ref}
      style={{
        zIndex,
        scale,
        y,
        clipPath,
        transformOrigin: "center top",
      }}
      className={`stackLayer ${isFirst ? "stackLayerFirst" : ""} ${
        sticky ? "stackSticky" : ""
      }`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "#0A2540",
          opacity: veilOpacity,
          pointerEvents: "none",
          zIndex: 20,
        }}
      />
    </motion.div>
  );
}
