"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { startFireworks } from "./fireworksShow";
import styles from "./newYear.module.css";

/** Clicking anywhere in the parent element sets off a burst. */
export default function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion() ?? false;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    return startFireworks(canvas, { still, clickTarget: canvas.parentElement });
  }, [still]);

  return <canvas ref={ref} className={styles.fireworks} aria-hidden="true" />;
}
