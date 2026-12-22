export const OFFER = {
  headline: "New Year. Stronger You.",
  name: "January Kickstart",
  price: 99,
  duration: "6 weeks",
  summary: "6 weeks of unlimited classes",
  startLabel: "Starts January 4",
  // Midnight in Edmond, OK (US Central, standard time).
  startsAt: "2027-01-04T00:00:00-06:00",
  cta: "Reserve your spot now",
  leadGoal: "January Kickstart ($99 / 6 weeks)",
  benefits: [
    { title: "Coach-led workouts", desc: "Every class is coached, with options for every movement." },
    { title: "Nutrition guidance", desc: "Real food plans for real lifestyles. No fads." },
    { title: "Accountability & support", desc: "Coaches who keep you showing up." },
    { title: "Beginners welcome", desc: "Never done a class like this? You don't need to be in shape to start." },
    { title: "A true community", desc: "Strangers on day one. Your biggest cheerleaders after that." },
  ],
} as const;

/** Resolves to false when the lead could not be sent. */
export type SubmitLead = (email: string, phone: string) => Promise<boolean>;

export interface NewYearSectionProps {
  /** Scrolls to the full contact form and prefills the offer. */
  onClaim: () => void;
  onSubmit: SubmitLead;
  onCallClick: () => void;
}
