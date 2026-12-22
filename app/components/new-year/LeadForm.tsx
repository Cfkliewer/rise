"use client";
import { useId } from "react";
import { OFFER, type SubmitLead } from "./offer";
import { useLeadForm } from "./useLeadForm";
import styles from "./newYear.module.css";

interface Props {
  onSubmit: SubmitLead;
  id?: string;
}

/** One field that takes an email or a phone number, so there is as little as possible to fill in. */
export default function LeadForm({ onSubmit, id }: Props) {
  const form = useLeadForm(onSubmit);
  const fieldId = useId();
  const errorId = `${fieldId}-error`;

  return (
    <form id={id} onSubmit={form.handleSubmit} noValidate className={styles.form}>
      <label htmlFor={fieldId} className={`heading-font ${styles.formLabel}`}>Enter your email or mobile number</label>
      <input
        id={fieldId} type="text" name="contact" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false}
        placeholder="you@email.com or (555) 123-4567"
        aria-invalid={Boolean(form.error)} aria-describedby={form.error ? errorId : undefined}
        value={form.contact} onChange={(event) => form.setContact(event.target.value)} className={styles.input}
      />
      {form.error && <p id={errorId} role="alert" className={styles.error}>{form.error}</p>}
      <button type="submit" disabled={form.sending} className={`heading-font ${styles.cta} ${styles.submit}`}>
        {form.sending ? "Sending..." : OFFER.cta}
      </button>
    </form>
  );
}
