import { useEffect, useState } from "react";

export type Countdown =
  | { status: "pending" }
  | { status: "started" }
  | { status: "counting"; days: number; hours: number; minutes: number; seconds: number };

function timeUntil(target: number): Countdown {
  const total = Math.ceil((target - Date.now()) / 1000);
  if (total <= 0) return { status: "started" };
  return {
    status: "counting",
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  };
}

/** Stays "pending" on the server and first render so the markup matches. Ticks only while active. */
export function useCountdown(isoDate: string, active: boolean) {
  const [countdown, setCountdown] = useState<Countdown>({ status: "pending" });

  useEffect(() => {
    const target = new Date(isoDate).getTime();
    let timer = 0;
    const tick = () => {
      const next = timeUntil(target);
      setCountdown(next);
      if (active && next.status === "counting") {
        const untilNextSecond = (target - Date.now()) % 1000 || 1000;
        timer = window.setTimeout(tick, untilNextSecond + 5);
      }
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [isoDate, active]);

  return countdown;
}
