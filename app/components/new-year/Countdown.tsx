"use client";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { OFFER } from "./offer";
import { useCountdown } from "./useCountdown";
import styles from "./newYear.module.css";

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className={styles.unit}>
      <span className={styles.unitWindow}>
        {/* A new key per value replays the roll-in. */}
        <span key={value} className={`heading-font ${styles.unitValue}`}>{value}</span>
      </span>
      <span className={styles.unitLabel}>{label}</span>
    </div>
  );
}

export default function Countdown() {
  const ref = useRef<HTMLDivElement>(null);
  const countdown = useCountdown(OFFER.startsAt, useInView(ref));

  if (countdown.status === "started") {
    return <p className={`heading-font ${styles.started}`}>The ball has dropped. It&rsquo;s go time.</p>;
  }

  const show = (value: number) => String(value).padStart(2, "0");
  const units = countdown.status === "counting"
    ? [show(countdown.days), show(countdown.hours), show(countdown.minutes), show(countdown.seconds)]
    : ["--", "--", "--", "--"];
  const label = countdown.status === "counting"
    ? `${countdown.days} days, ${countdown.hours} hours and ${countdown.minutes} minutes until we start`
    : "Countdown to the start";

  return (
    <div ref={ref} role="timer" aria-label={label} className={styles.countdown}>
      {["Days", "Hours", "Min", "Sec"].map((name, i) => <Unit key={name} value={units[i]} label={name} />)}
    </div>
  );
}
