"use client";

import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function InteractiveBackground() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(16, 185, 129, 0.09), transparent 65%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural grid masked toward viewport edges */}
      <div
        className="bg-tech-grid absolute inset-0 opacity-70"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
        }}
      />

      {/* Ambient drifting gradient glows */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 32, -18, 0],
                y: [0, -24, 18, 0],
                scale: [1, 1.06, 0.96, 1],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-36 left-[12%] h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[120px]"
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -28, 20, 0],
                y: [0, 26, -16, 0],
                scale: [1, 0.95, 1.05, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[38%] -right-28 h-[380px] w-[380px] rounded-full bg-teal-500/[0.08] blur-[120px]"
      />
      <div className="absolute -bottom-40 left-[35%] h-[340px] w-[460px] rounded-full bg-emerald-600/[0.06] blur-[130px]" />

      {/* Pointer-following spotlight */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute inset-0"
          style={{ background: spotlight }}
        />
      )}
    </div>
  );
}
