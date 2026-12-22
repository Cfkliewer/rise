"use client";
import { useState } from "react";
import Image from "next/image";
import TornEdge from "../TornEdge";
import Countdown from "./Countdown";
import Fireworks from "./Fireworks";
import Headline from "./Headline";
import KettlebellBall from "./KettlebellBall";
import LeadForm from "./LeadForm";
import LiveZone from "./LiveZone";
import { OFFER, type NewYearSectionProps } from "./offer";
import Skyline from "./Skyline";
import Sparkle from "./Sparkle";
import { useNewYearConfetti } from "./useNewYearConfetti";
import styles from "./newYear.module.css";

function Pitch({ onSubmit, onCallClick }: Pick<NewYearSectionProps, "onSubmit" | "onCallClick">) {
  const [sent, setSent] = useState(false);
  useNewYearConfetti(sent);

  const submit: NewYearSectionProps["onSubmit"] = async (...lead) => {
    const ok = await onSubmit(...lead);
    setSent(ok);
    return ok;
  };

  return (
    <div className={styles.pitch}>
      <div className={styles.titleBlock}>
        <Image src="/rise-logo.png" alt="822 Athletics logo" width={160} height={116} priority className={styles.logo} />
        <h1>
          <span className={`marker-font ${styles.tag}`}>{"// GYM & GROUP FITNESS IN EDMOND, OK"}</span>{" "}
          <span className={`heading-font ${styles.title}`}>
            <Headline />
            <Sparkle style={{ top: "-6%", left: "-3%" }} />
            <Sparkle style={{ top: "44%", right: "2%", animationDelay: "-1.3s" }} />
          </span>
        </h1>
      </div>
      <p className={styles.lede}>
        Make this the New Year&apos;s resolution you keep past February. Lose weight, get stronger and feel better
        with good food, good sweat and good people at our family-friendly gym in Edmond.
      </p>
      <Countdown />
      <div className={styles.sectionForm}>
        {sent ? (
          <p role="status" className={`heading-font ${styles.sent}`}>Cheers! A coach will reach out soon.</p>
        ) : (
          <LeadForm id="new-year-form" onSubmit={submit} />
        )}
        <a href="tel:4053613471" onClick={onCallClick} className={styles.call}>Or call 405-361-3471</a>
      </div>
    </div>
  );
}

function BallDrop() {
  return (
    <div className={styles.dropStage}>
      <KettlebellBall />
      <div className={styles.plaque}>
        <h2 className={styles.offerName}>{OFFER.name}</h2>
        <p className={styles.offerSummary}>{OFFER.summary}</p>
        <p className={styles.offerStart}>{OFFER.startLabel}</p>
      </div>
    </div>
  );
}

function Benefits({ onClaim }: Pick<NewYearSectionProps, "onClaim">) {
  return (
    <div className={`noise-bg ${styles.band}`}>
      <LiveZone className={styles.benefits}>
        <div>
          <span className={`marker-font ${styles.bandTag}`}>{"// WHAT YOU GET"}</span>
          <h2 className={styles.benefitsTitle}>Raise a water bottle to:</h2>
        </div>
        <ul className={styles.benefitList}>
          {OFFER.benefits.map(({ title, desc }, i) => (
            <li key={title} className={styles.benefit} style={{ animationDelay: `${i * 0.1}s` }}>
              <span className={`heading-font ${styles.benefitName}`}>{title}</span>
              <span className={styles.benefitDesc}>{desc}</span>
            </li>
          ))}
        </ul>
        <button type="button" onClick={onClaim} className={`heading-font ${styles.cta} ${styles.bandCta}`}>{OFFER.cta}</button>
      </LiveZone>
    </div>
  );
}

export default function NewYearSection({ onClaim, onSubmit, onCallClick }: NewYearSectionProps) {
  return (
    <section id="new-year" className={styles.section}>
      <LiveZone className={styles.sky}>
        <Fireworks />
        <div className={styles.stage}>
          <Pitch onSubmit={onSubmit} onCallClick={onCallClick} />
          <BallDrop />
        </div>
        <Skyline />
      </LiveZone>
      <TornEdge />
      <Benefits onClaim={onClaim} />
      <TornEdge flip />
    </section>
  );
}
