"use client";

import { Analytics } from "@vercel/analytics/react";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faTiktok } from "@fortawesome/free-brands-svg-icons";
import StructuredData from "./components/StructuredData";
import { FAQ } from "./components/faq";
import { OFFER } from "./components/new-year/offer";
import NewYearSection from "./components/new-year/NewYearSection";
import TornEdge from "./components/TornEdge";

declare global {
  interface Window {
    gtag?: (command: "event", eventName: string, parameters?: Record<string, string | number | boolean>) => void;
  }
}

function trackEvent(eventName: string, parameters: Record<string, string | number | boolean> = {}) {
  window.gtag?.("event", eventName, parameters);
}

/* ══════════════════════════════════════════════════════════════════
   822 ATHLETICS — BRUTALIST RAW ENERGY HOMEPAGE
   ══════════════════════════════════════════════════════════════════ */

// ─── SCHEDULE DATA ───
const SCHEDULE: Record<string, { time: string; label: string; highlight?: boolean }[]> = {
  Monday: [
    { time: "5:00 AM", label: "Workout of the Day" },
    { time: "6:00 AM", label: "Workout of the Day" },
    { time: "12:00 PM", label: "Workout of the Day" },
    { time: "4:00 PM", label: "Open Gym" },
    { time: "5:30 PM", label: "Workout of the Day" },
  ],
  Tuesday: [
    { time: "5:00 AM", label: "Workout of the Day" },
    { time: "12:00 PM", label: "Workout of the Day" },
    { time: "4:00 PM", label: "Open Gym" },
    { time: "5:30 PM", label: "Workout of the Day" },
  ],
  Wednesday: [
    { time: "5:00 AM", label: "Workout of the Day" },
    { time: "6:00 AM", label: "Workout of the Day" },
    { time: "12:00 PM", label: "Workout of the Day" },
    { time: "4:00 PM", label: "Open Gym" },
    { time: "5:15 PM", label: "Workout of the Day" },
    { time: "6:15 PM", label: "Strength Class" },
  ],
  Thursday: [
    { time: "5:00 AM", label: "Workout of the Day" },
    { time: "12:00 PM", label: "Workout of the Day" },
    { time: "4:00 PM", label: "Open Gym" },
    { time: "5:30 PM", label: "Workout of the Day" },
  ],
  Friday: [
    { time: "5:00 AM", label: "Workout of the Day" },
    { time: "6:00 AM", label: "Workout of the Day" },
    { time: "12:00 PM", label: "Workout of the Day" },
    { time: "4:00 PM", label: "Open Gym" },
    { time: "5:15 PM", label: "Strength Class" },
  ],
  Saturday: [
    { time: "8:15 AM", label: "Workout of the Day" },
    { time: "9:15 AM", label: "Workout of the Day" },
  ],
  Sunday: [
    { time: "10:00 AM – 12:00 PM", label: "Sunday Funday" },
  ],
};

const DAY_KEYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// ─── TESTIMONIALS ───
const TESTIMONIALS = [
  {
    quote: "The coaches ensure everyone (all skill levels) have a successful and enjoyable experience every session. The bonus is all of the \"strangers\" you meet the first few days that instantly become your biggest cheerleaders.",
    name: "Kym Manning",
    image: null,
  },
  {
    quote: "I initially signed up for a six-week bootcamp to feel a bit more confident in the dress I was wearing in my best friend's wedding. I almost didn't go inside the first day but I'm glad I did! The coaches helped push towards my goals by supporting and encouraging me in the gym AND in life.",
    name: "Lindsay Steele",
    image: null,
  },
  {
    quote: "When I first inquired about Rise, I honestly didn't think I would be able to participate. I have a past medical history that includes multiple orthopedic surgeries. However, all of the coaches have assisted me with modifications when needed to keep my workout safe, pain free and still very effective! In fact, I'm now able to do many movements completely pain free!",
    name: "Casey Campbell",
    image: null,
  },
];

const TESTIMONIAL_IMAGES = ["/joy.jpg", "/drew.jpg", "/tamika.jpg"];

// ─── COACHES ───
const COACHES = [
  { name: "JENAE JUDGE", role: "Owner/Head Coach", url: "/jenae.jpg" },
  { name: "AMY POWERS", role: "Coach", url: "/amy.jpg" },
  { name: "ANDREW EYMAN", role: "Coach", url: "/andrew.jpg" },
];

// ─── PRICING ───
const PRICING = [
  { plan: "3 CLASSES/WEEK", price: "$125/MO" },
  { plan: "4 CLASSES/WEEK", price: "$140/MO" },
  { plan: "UNLIMITED CLASSES", price: "$155/MO" },
];

const DISCOUNTS = [
  { label: "TEACHER", amount: "10%" },
  { label: "FIRST RESPONDER", amount: "10%" },
  { label: "STUDENT", amount: "10%" },
  { label: "SPOUSE", amount: "20%" },
  { label: "PRE-PAY (6MO+)", amount: "10%" },
];

// ═══════════════════════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════════════════════
export default function Home() {
  const formRef = useRef<HTMLFormElement>(null);
  const submitBtnRef = useRef<HTMLButtonElement>(null);

  // ─── STATE ───
  const [emailSent, setEmailSent] = useState(false);
  const [hideFloatingCta, setHideFloatingCta] = useState(false);
  const [selectedDay, setSelectedDay] = useState(new Date().getDay());
  const [formValues, setFormValues] = useState({ name: "", email: "", phone: "", goals: "" });
  const [formError, setFormError] = useState<string | undefined>();

  // ─── SCROLL SPY FOR FLOATING CTA ───
  useEffect(() => {
    const check = () => {
      const rect = document.getElementById("submit-btn")?.getBoundingClientRect();
      const formReached = rect ? rect.top <= window.innerHeight : false;
      // The New Year section has its own button, and the floating one would cover its text.
      const offer = document.getElementById("new-year")?.getBoundingClientRect();
      const offerInView = offer ? offer.top < window.innerHeight * 0.8 && offer.bottom > window.innerHeight * 0.4 : false;
      setHideFloatingCta(formReached || offerInView);
    };
    check();
    window.addEventListener("scroll", check);
    return () => window.removeEventListener("scroll", check);
  }, []);

  useEffect(() => {
    const reportedDepths = new Set<number>();
    const reportScrollDepth = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const progress = (window.scrollY / maxScroll) * 100;
      [25, 50, 75].forEach((depth) => {
        if (progress >= depth && !reportedDepths.has(depth)) {
          reportedDepths.add(depth);
          trackEvent("scroll_depth", { percent: depth });
        }
      });
    };
    window.addEventListener("scroll", reportScrollDepth, { passive: true });
    reportScrollDepth();
    return () => window.removeEventListener("scroll", reportScrollDepth);
  }, []);

  // ─── FORM HANDLERS ───
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.target.id === "phone" || e.target.id === "email") setFormError(undefined);
    setFormValues((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValues.email && !formValues.phone) { setFormError("Email or phone is required"); return; }
    try {
      await axios.post("api/send-mail", formValues);
      trackEvent("lead_form_submit", { form_location: "contact" });
      setEmailSent(true);
      setFormValues({ name: "", email: "", phone: "", goals: "" });
      setTimeout(() => setEmailSent(false), 5000);
    } catch {
      setFormError("Could not send your request. Please call or text us.");
    }
  };

  const sendOfferLead = async (email: string, phone: string) => {
    try {
      await axios.post("api/send-mail", { name: "", email, phone, goals: `${OFFER.leadGoal} - New Year Section Signup` });
      trackEvent("lead_form_submit", { form_location: "new_year" });
      return true;
    } catch {
      return false;
    }
  };

  const goToForm = (source: string, prefillGoals?: string) => {
    trackEvent("cta_click", { cta_source: source });

    if (prefillGoals) {
      setFormValues((prev) => ({ ...prev, goals: prefillGoals }));
    }
    formRef.current?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("name")?.focus(), 600);
  };

  return (
    <>
      <style jsx global>{`

        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-ticker { animation: ticker 20s linear infinite; }

        @keyframes pulse-border {
          0%, 100% { border-color: #FFD700; }
          50% { border-color: #FF006E; }
        }
        .animate-pulse-border { animation: pulse-border 2s ease-in-out infinite; }

        .noise-bg { position: relative; }
        .noise-bg::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 1;
        }

        .design1 * { font-family: var(--font-barlow), sans-serif; }
        .design1 h1, .design1 h2, .design1 h3, .design1 .heading-font { font-family: var(--font-bebas), sans-serif; }
        .design1 .marker-font { font-family: var(--font-marker), cursive; }
        .design1 input, .design1 textarea { font-family: var(--font-barlow), sans-serif; }

        /* Hide scrollbar for horizontal scroll areas */
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }

        /* Prevent iOS zoom on input focus — inputs must be at least 16px */
        @media (max-width: 640px) {
          .design1 input, .design1 textarea, .design1 select {
            font-size: 16px !important;
          }
        }

        /* FAQ Details/Summary styling */
        details summary::-webkit-details-marker {
          display: none;
        }
        details[open] summary ~ * {
          animation: faq-open 0.3s ease-in-out;
        }
        @keyframes faq-open {
          0% {
            opacity: 0;
            transform: translateY(-10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <main className="design1 min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden">
        <StructuredData />

        {/* ════════════════ TICKER BAR ════════════════ */}
        <div className="bg-[#FFD700] text-black py-1.5 sm:py-2 overflow-hidden relative z-50">
          <div className="animate-ticker whitespace-nowrap flex">
            {Array(8).fill(null).map((_, i) => (
              <span key={i} className="heading-font text-sm sm:text-lg tracking-[0.2em] sm:tracking-[0.3em] mx-4 sm:mx-8">
                NEW YEAR. STRONGER YOU. — JANUARY KICKSTART — $99 — 6 WEEKS UNLIMITED CLASSES — STARTS JANUARY 4 — 822 ATHLETICS — EDMOND OK —
              </span>
            ))}
          </div>
        </div>

        {/* ════════════════ NEW YEAR OFFER ════════════════ */}
        <NewYearSection
          onClaim={() => goToForm("new_year", OFFER.leadGoal)}
          onSubmit={sendOfferLead}
          onCallClick={() => trackEvent("contact_click", { method: "phone", location: "new_year" })}
        />

        {/* ════════════════ TESTIMONIALS WITH IMAGES ════════════════ */}
        <section className="py-14 sm:py-24 px-4 relative">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "repeating-linear-gradient(45deg, #FFD700 0px, #FFD700 1px, transparent 1px, transparent 40px)" }} />
          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10 sm:mb-16">
              <span className="marker-font text-[#FF006E] text-base sm:text-xl">{"// NOT JUST REPS"}</span>
              <h2 className="heading-font text-[10vw] sm:text-[12vw] md:text-[6rem] text-white leading-[0.9] mt-2">
                SEE OUR <span className="text-[#FFD700]">SUCCESS</span>
              </h2>
            </motion.div>

            {/* Alternating image + quote rows */}
            <div className="space-y-4 sm:space-y-6">
              {TESTIMONIALS.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-4 sm:gap-6 items-stretch`}
                >
                  {/* Image */}
                  {TESTIMONIAL_IMAGES[i] && (
                    <div className="md:w-1/3 relative h-64 sm:h-72 md:h-auto overflow-hidden border-2 border-[#222] group">
                      <Image src={TESTIMONIAL_IMAGES[i]} alt={`${t.name} - 822 Athletics member success story and transformation`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-center group-hover:scale-105 transition-transform duration-700" style={{ objectPosition: 'center 20%' }} loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60" />
                    </div>
                  )}
                  {/* Quote */}
                  <div className="flex-1 bg-[#111] border-2 border-[#222] p-5 sm:p-8 flex flex-col justify-center relative group hover:border-[#FFD700] transition-all duration-300">
                    <div className="flex gap-2 sm:gap-3">
                      <span className="text-3xl sm:text-5xl text-[#FFD700] heading-font leading-none flex-shrink-0">&ldquo;</span>
                      <p className="text-sm sm:text-lg font-semibold text-gray-300 leading-relaxed">{t.quote}</p>
                    </div>
                    <div className="mt-4 sm:mt-6 flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#FFD700] flex items-center justify-center heading-font text-black text-sm sm:text-lg shrink-0">{t.name[0]}</div>
                      <span className="heading-font text-base sm:text-xl text-white">— {t.name}</span>
                    </div>
                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#FFD700] group-hover:w-full transition-all duration-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════ PRICING ════════════════ */}
        <section className="py-14 sm:py-20 px-4 bg-[#0F0F0F] relative">
          <div className="max-w-5xl mx-auto">
            <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
              <span className="marker-font text-[#FF006E] text-base sm:text-xl">{"// INVEST IN YOURSELF"}</span>
              <h2 className="heading-font text-5xl sm:text-6xl md:text-8xl text-white mt-2">PRICING</h2>
            </motion.div>

            {/* January Kickstart featured */}
            <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
              className="bg-[#D83728] p-5 sm:p-8 md:p-10 relative overflow-hidden mb-4 sm:mb-6 border-2 border-[#D83728] hover:border-[#FFD700] transition-colors"
            >
              <div className="absolute top-0 left-0 bg-[#FFD700] text-black heading-font text-xs sm:text-sm px-6 sm:px-8 py-1 transform -rotate-45 -translate-x-4 sm:-translate-x-6 translate-y-2 sm:translate-y-3">HOT DEAL</div>
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-center md:text-left">
                  <h3 className="heading-font text-2xl sm:text-4xl md:text-5xl text-white">JANUARY KICKSTART</h3>
                  <p className="heading-font text-lg sm:text-2xl text-[#FFD700]">6 WEEKS OF UNLIMITED CLASSES — STARTS JANUARY 4</p>
                  <ul className="mt-2 sm:mt-3 space-y-0.5 sm:space-y-1">
                    {OFFER.benefits.map(({ title }, i) => (
                      <li key={i} className="text-white/80 font-semibold text-sm sm:text-lg flex items-center gap-2">
                        <span className="text-[#FFD700]">&#8226;</span> {title.toUpperCase()}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-center shrink-0 w-full md:w-auto flex md:block items-center justify-between md:justify-center gap-4">
                  <div className="heading-font text-4xl sm:text-5xl md:text-6xl text-white">${OFFER.price}</div>
                  <button onClick={() => goToForm("pricing", OFFER.leadGoal)} className="mt-0 md:mt-3 bg-[#FFD700] text-black heading-font text-base sm:text-lg px-5 sm:px-6 py-2 active:bg-white hover:bg-white transition-colors">
                    SIGN UP NOW
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Monthly pricing */}
            <div className="space-y-1.5 sm:space-y-2">
              {PRICING.map((p, i) => (
                <motion.div key={i} initial={{ x: -40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="flex justify-between items-center bg-[#111] border border-[#222] px-4 sm:px-6 md:px-8 py-3.5 sm:py-5 hover:border-[#FFD700] transition-all group"
                >
                  <span className="heading-font text-base sm:text-2xl md:text-3xl text-white group-hover:text-[#FFD700] transition-colors">{p.plan}</span>
                  <span className="heading-font text-base sm:text-2xl md:text-3xl text-[#FFD700]">{p.price}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════ DISCOUNTS ════════════════ */}
        <TornEdge color="#FFD700" />
        <section className="bg-[#FFD700] text-black py-10 sm:py-16 px-4 noise-bg">
          <div className="max-w-5xl mx-auto">
            <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="text-center mb-6 sm:mb-12">
              <h2 className="heading-font text-5xl sm:text-6xl md:text-8xl">DISCOUNTS</h2>
            </motion.div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3">
              {DISCOUNTS.map((d, i) => (
                <motion.div key={i} initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className={`bg-black text-center p-4 sm:p-6 group active:bg-[#D83728] hover:bg-[#D83728] transition-all duration-300 ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}
                >
                  <div className="heading-font text-sm sm:text-lg md:text-xl text-white mb-1 sm:mb-2">{d.label}</div>
                  <div className="heading-font text-3xl sm:text-4xl md:text-5xl text-[#FFD700] group-hover:text-white group-active:text-white transition-colors">{d.amount}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        <TornEdge flip color="#FFD700" />

        {/* ════════════════ SCHEDULE ════════════════ */}
        <section className="py-14 sm:py-24 px-4 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#111] to-[#0A0A0A]" />
          <div className="max-w-5xl mx-auto relative z-10">
            <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
              <span className="marker-font text-[#FF006E] text-base sm:text-xl">{"// SHOW UP"}</span>
              <h2 className="heading-font text-5xl sm:text-6xl md:text-8xl text-white mt-2">SCHEDULE</h2>
            </motion.div>

            {/* Day selector — horizontal scroll on mobile */}
            <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto mb-6 sm:mb-8 scrollbar-hide">
              <div className="flex sm:flex-wrap sm:justify-center gap-1.5 sm:gap-2 min-w-max sm:min-w-0">
                {DAY_KEYS.map((day, i) => (
                  <button
                    key={day}
                    onClick={() => {
                      setSelectedDay(i);
                      trackEvent("schedule_day_selected", { day: day.toLowerCase() });
                    }}
                    className={`heading-font text-base sm:text-lg md:text-xl px-3 sm:px-4 md:px-6 py-2 border-2 transition-all duration-200 whitespace-nowrap ${
                      selectedDay === i
                        ? "bg-[#FFD700] text-black border-[#FFD700]"
                        : "border-[#333] text-gray-400 active:border-[#FFD700] active:text-[#FFD700] hover:border-[#FFD700] hover:text-[#FFD700]"
                    }`}
                  >
                    {day.slice(0, 3).toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Schedule grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDay}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-4 sm:mb-6">
                  <span className="heading-font text-2xl sm:text-3xl text-[#FFD700]">{DAY_KEYS[selectedDay]}</span>
                </div>
                <div className="space-y-1.5 sm:space-y-2 max-w-2xl mx-auto">
                  {SCHEDULE[DAY_KEYS[selectedDay]].map((slot, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={`flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4 border transition-all ${
                        slot.highlight
                          ? "bg-[#FFD700] text-black border-[#FFD700]"
                          : "bg-[#111] border-[#222] hover:border-[#FFD700]"
                      }`}
                    >
                      <span className={`heading-font text-base sm:text-xl md:text-2xl ${slot.highlight ? "text-black" : "text-[#FFD700]"}`}>{slot.time}</span>
                      <span className={`heading-font text-sm sm:text-lg md:text-xl ${slot.highlight ? "text-black" : "text-gray-300"}`}>{slot.label}</span>
                    </motion.div>
                  ))}
                </div>

              </motion.div>
            </AnimatePresence>

          </div>
        </section>

        {/* ════════════════ COACHES ════════════════ */}
        <section className="py-14 sm:py-24 px-4 bg-[#0F0F0F] relative">
          <div className="max-w-6xl mx-auto">
            <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="text-center mb-10 sm:mb-16">
              <span className="marker-font text-[#FF006E] text-base sm:text-xl">{"// YOUR CREW"}</span>
              <h2 className="heading-font text-5xl sm:text-6xl md:text-8xl text-white mt-2">COACHES</h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              {COACHES.map((coach, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative group"
                >
                  <div className="relative h-[350px] sm:h-[380px] md:h-[450px] overflow-hidden border-2 border-[#222] group-hover:border-[#FFD700] transition-colors">
                    <Image src={coach.url} alt={`${coach.name}, ${coach.role} at 822 Athletics Edmond`} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover object-center group-hover:scale-105 transition-transform duration-700" style={{ objectPosition: 'center 15%' }} loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                      <div className="heading-font text-2xl sm:text-3xl text-[#FFD700]">{coach.name}</div>
                      {coach.role && <div className="heading-font text-base sm:text-lg text-white/60 mt-0.5 sm:mt-1">{coach.role}</div>}
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#FFD700] group-hover:w-full transition-all duration-500" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════ CONTACT + MAP ════════════════ */}
        <TornEdge color="#D83728" />
        <section className="bg-[#D83728] py-12 sm:py-20 px-4 relative noise-bg">
          <div className="max-w-6xl mx-auto">
            <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
              <h2 className="heading-font text-4xl sm:text-6xl md:text-8xl text-white leading-tight">DISCOVER YOUR BEST YOU</h2>
              <p className="heading-font text-lg sm:text-2xl text-white/70 mt-2">
                Call or text us at: <a href="tel:4053613471" onClick={() => trackEvent("contact_click", { method: "phone", location: "contact" })} className="text-[#FFD700] underline">(405) 361-3471</a> — Or drop in
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {/* Map + address */}
              <motion.div initial={{ x: -40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }}>
                <div className="border-2 sm:border-4 border-[#FFD700] p-1.5 sm:p-2 bg-[#111]">
                  <iframe
                    src="https://www.google.com/maps?q=14310%20N%20Lincoln%20Blvd%20Suite%20300%2C%20Edmond%2C%20OK%2073013&output=embed"
                    width="100%" height="250"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(50%)" }}
                    allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="822 Athletics Location"
                    className="sm:h-[300px]"
                  />
                </div>
                <div className="mt-3 sm:mt-4 space-y-2">
                  <div className="border-l-4 border-[#FFD700] pl-3 sm:pl-4">
                    <p className="heading-font text-base sm:text-xl text-white">14310 N. Lincoln Blvd., Ste. 300</p>
                    <p className="heading-font text-base sm:text-xl text-white">Edmond, OK 73013</p>
                  </div>
                </div>
              </motion.div>

              {/* Contact form */}
              <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}>
                <form ref={formRef} onSubmit={sendEmail} className="space-y-3 sm:space-y-4">
                  <div>
                    <label className="heading-font text-base sm:text-xl text-white/80 block mb-1">NAME</label>
                    <input id="name" value={formValues.name} onChange={handleChange}
                      className="w-full h-11 sm:h-12 bg-[#0A0A0A] border-2 border-[#FFD700]/30 text-white px-3 sm:px-4 heading-font text-base sm:text-lg focus:border-[#FFD700] focus:outline-none transition-colors rounded-none"
                      style={{ fontSize: "16px" }}
                    />
                  </div>
                  <div>
                    <label className="heading-font text-base sm:text-xl text-white/80 block mb-1">EMAIL</label>
                    <input id="email" value={formValues.email} onChange={handleChange}
                      className="w-full h-11 sm:h-12 bg-[#0A0A0A] border-2 border-[#FFD700]/30 text-white px-3 sm:px-4 heading-font text-base sm:text-lg focus:border-[#FFD700] focus:outline-none transition-colors rounded-none"
                      style={{ fontSize: "16px" }}
                    />
                  </div>
                  <div>
                    <label className="heading-font text-base sm:text-xl text-white/80 block mb-1">PHONE</label>
                    <input id="phone" value={formValues.phone} onChange={handleChange}
                      className="w-full h-11 sm:h-12 bg-[#0A0A0A] border-2 border-[#FFD700]/30 text-white px-3 sm:px-4 heading-font text-base sm:text-lg focus:border-[#FFD700] focus:outline-none transition-colors rounded-none"
                      style={{ fontSize: "16px" }}
                    />
                  </div>
                  <div>
                    <label className="heading-font text-base sm:text-xl text-white/80 block mb-1">GOALS</label>
                    <textarea id="goals" value={formValues.goals} onChange={handleChange}
                      className="w-full h-24 md:h-32 bg-[#0A0A0A] border-2 border-[#FFD700]/30 text-white px-3 sm:px-4 pt-3 heading-font text-base sm:text-lg focus:border-[#FFD700] focus:outline-none transition-colors resize-none rounded-none"
                      style={{ fontSize: "16px" }}
                    />
                  </div>
                  {formError && <p className="text-[#FFD700] heading-font text-base sm:text-lg">{formError}</p>}
                  <button
                    ref={submitBtnRef}
                    id="submit-btn"
                    type="submit"
                    className="w-full bg-[#FFD700] text-black heading-font text-xl sm:text-2xl md:text-3xl py-3.5 sm:py-4 border-3 sm:border-4 border-black active:bg-white hover:bg-white transition-all duration-200 hover:shadow-[6px_6px_0px_#000]"
                  >
                    START MY JOURNEY
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
        <TornEdge flip color="#D83728" />

        {/* ════════════════ FAQ ════════════════ */}
        <section className="py-14 sm:py-24 px-4 bg-[#0A0A0A] relative">
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: "repeating-linear-gradient(0deg, #FFD700 0px, #FFD700 1px, transparent 1px, transparent 50px), repeating-linear-gradient(90deg, #FFD700 0px, #FFD700 1px, transparent 1px, transparent 50px)"
          }} />
          <div className="max-w-4xl mx-auto relative z-10">
            <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="text-center mb-10 sm:mb-16">
              <span className="marker-font text-[#FF006E] text-base sm:text-xl">{"// GOT QUESTIONS?"}</span>
              <h2 className="heading-font text-5xl sm:text-6xl md:text-8xl text-white mt-2">
                FAQ<span className="text-[#FFD700]">s</span>
              </h2>
            </motion.div>

            <div className="space-y-3 sm:space-y-4">
              {FAQ.map((faq, i) => (
                <motion.details
                  key={i}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group bg-[#111] border-2 border-[#222] hover:border-[#FFD700] transition-all duration-300"
                  onToggle={(event) => {
                    if (event.currentTarget.open) trackEvent("faq_open", { question_number: i + 1 });
                  }}
                >
                  <summary className="cursor-pointer px-4 sm:px-6 py-4 sm:py-5 flex justify-between items-center list-none">
                    <span className="heading-font text-base sm:text-xl md:text-2xl text-white group-hover:text-[#FFD700] transition-colors pr-4">
                      {faq.question}
                    </span>
                    <span className="text-[#FFD700] heading-font text-2xl sm:text-3xl shrink-0 group-open:rotate-45 transition-transform duration-300">
                      +
                    </span>
                  </summary>
                  <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0">
                    <div className="border-t-2 border-[#222] pt-3 sm:pt-4">
                      <p className="text-gray-300 text-sm sm:text-base md:text-lg font-semibold leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </motion.details>
              ))}
            </div>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8 sm:mt-12 text-center"
            >
              <p className="text-gray-400 font-semibold text-sm sm:text-base mb-4">Still have questions?</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="tel:4053613471" onClick={() => trackEvent("contact_click", { method: "phone", location: "faq" })} className="bg-[#FFD700] text-black heading-font text-base sm:text-lg px-6 py-3 border-2 border-black active:bg-white hover:bg-white transition-colors">
                  CALL US
                </a>
                <a href="sms:4053613471" onClick={() => trackEvent("contact_click", { method: "text", location: "faq" })} className="bg-[#111] text-[#FFD700] heading-font text-base sm:text-lg px-6 py-3 border-2 border-[#FFD700] active:bg-[#FFD700] active:text-black hover:bg-[#FFD700] hover:text-black transition-colors">
                  TEXT US
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ════════════════ FINAL CTA ════════════════ */}
        <section className="relative py-20 sm:py-32 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-[#0A0A0A]" />
          <div className="absolute inset-0 opacity-[0.06]" style={{
            backgroundImage: "linear-gradient(#FFD700 1px, transparent 1px), linear-gradient(90deg, #FFD700 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }} />
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <Image src="/rise-logo.png" alt="822 Athletics logo - Edmond fitness gym" width={80} height={80} className="w-14 h-14 sm:w-20 sm:h-20 mx-auto mb-6 sm:mb-8 opacity-40 object-contain" />
            <h2 className="heading-font text-[11vw] sm:text-[12vw] md:text-[6rem] text-white leading-[0.9]">
              STOP<br /><span className="text-[#FFD700]">WAITING.</span>
            </h2>
            <p className="marker-font text-base sm:text-xl md:text-2xl text-white/80 mt-4 sm:mt-6 transform -rotate-1">New year. Stronger you. We start January 4.</p>
            <div className="mt-8 sm:mt-12">
              <button onClick={() => goToForm("final", OFFER.leadGoal)} className="w-full sm:w-auto bg-[#FFD700] text-black heading-font text-xl sm:text-2xl md:text-3xl px-8 sm:px-12 py-4 sm:py-5 border-3 sm:border-4 border-black active:bg-white hover:bg-white transition-all duration-200 transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_#FFD700]">
                JOIN FOR $99
              </button>
            </div>
          </div>
        </section>

        {/* ════════════════ FOOTER ════════════════ */}
        <footer className="bg-black py-4 sm:py-8 px-4 border-t-2 border-[#222]">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <Image src="/rise-logo.png" alt="822 Athletics - Edmond group fitness gym" width={32} height={32} className="w-6 h-6 sm:w-8 sm:h-8 object-contain" />
              <span className="heading-font text-base sm:text-xl text-white">822 ATHLETICS</span>
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
              <a href="https://www.facebook.com/822athletics" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FFD700] transition-colors">
                <FontAwesomeIcon icon={faFacebook} className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
              <a href="https://www.instagram.com/822athletics" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FFD700] transition-colors">
                <FontAwesomeIcon icon={faInstagram} className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
              <a href="https://www.tiktok.com/@822athletics" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#FFD700] transition-colors">
                <FontAwesomeIcon icon={faTiktok} className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            </div>
            <div className="text-gray-600 font-semibold text-xs sm:text-sm text-center sm:text-right">
              <p className="hidden sm:block">14310 N. Lincoln Blvd., Ste. 300, Edmond, OK 73013</p>
              <p>405-361-3471 &bull; www.822athletics.com</p>
            </div>
          </div>
        </footer>

        {/* ════════════════ FLOATING CTA ════════════════ */}
        {!hideFloatingCta && (
          <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 2, duration: 0.5 }} className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
            <button onClick={() => goToForm("floating")} className="block bg-[#FF006E] text-white heading-font text-sm sm:text-lg px-4 sm:px-6 py-2.5 sm:py-3 border-2 border-white active:bg-[#FFD700] active:text-black hover:bg-[#FFD700] hover:text-black hover:border-black transition-all duration-200 shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000]">
              START MY JOURNEY
            </button>
          </motion.div>
        )}

        {/* ════════════════ EMAIL SENT TOAST ════════════════ */}
        <AnimatePresence>
          {emailSent && (
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 bg-[#0A0A0A] border-2 border-[#FFD700] p-4 sm:p-6 flex items-center gap-3 sm:gap-4 shadow-[4px_4px_0px_#FFD700]"
            >
              <div className="text-3xl sm:text-4xl text-[#FFD700]">&#10003;</div>
              <div>
                <div className="heading-font text-lg sm:text-xl text-white">EMAIL SENT!</div>
                <div className="text-gray-400 font-semibold text-xs sm:text-sm">A coach will reach out shortly.</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Analytics />
    </>
  );
}
