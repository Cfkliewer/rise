import { FormEvent, useState } from "react";
import type { SubmitLead } from "./offer";

const EMAIL_PATTERN = /^[\w\-.+]+@([\w-]+\.)+[\w-]{2,}$/;

/** Offer lead form: one field that accepts an email or a phone number. */
export function useLeadForm(onSubmit: SubmitLead) {
  const [contact, setContactValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const setContact = (value: string) => { setContactValue(value); setError(null); };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;

    const value = contact.trim();
    const isEmail = value.includes("@");
    if (!value) { setError("Enter an email or phone number"); return; }
    if (isEmail && !EMAIL_PATTERN.test(value)) { setError("Enter a valid email"); return; }
    if (!isEmail && value.replace(/\D/g, "").length < 10) { setError("Enter a valid phone number"); return; }

    setSending(true);
    const sent = await onSubmit(isEmail ? value : "", isEmail ? "" : value);
    setSending(false);
    if (!sent) setError("Could not send your request. Please call or text us.");
  };

  return { contact, setContact, error, sending, handleSubmit };
}
