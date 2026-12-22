import { useEffect } from "react";

/** Confetti from both sides of the screen when `fire` turns true. */
export function useNewYearConfetti(fire: boolean) {
  useEffect(() => {
    if (!fire) return;
    let cancelled = false;
    let reset: (() => void) | undefined;

    import("canvas-confetti").then(({ default: confetti }) => {
      if (cancelled) return;
      reset = confetti.reset;
      const shared = {
        particleCount: 90,
        spread: 70,
        startVelocity: 55,
        colors: ["#FFD700", "#FF006E", "#D83728", "#FF6B35", "#FFFFFF"],
        shapes: ["star", "square"] as ("star" | "square")[],
        zIndex: 100002,
        disableForReducedMotion: true,
      };
      confetti({ ...shared, angle: 60, origin: { x: 0, y: 0.8 } });
      confetti({ ...shared, angle: 120, origin: { x: 1, y: 0.8 } });
    }).catch(() => {}); // Decoration only.

    return () => { cancelled = true; reset?.(); };
  }, [fire]);
}
