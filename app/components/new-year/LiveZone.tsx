"use client";
import { type ReactNode, useRef } from "react";
import { useInView } from "framer-motion";
import styles from "./newYear.module.css";

interface Props {
  className: string;
  children: ReactNode;
}

/** CSS animations inside only run while the zone is on screen (see [data-live] in the stylesheet). */
export default function LiveZone({ className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref, { margin: "-15% 0px" });
  return <div ref={ref} data-live={live} className={`${styles.zone} ${className}`}>{children}</div>;
}
