"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, CalendarDays, Check, Headset, Layers3, Mail, MessageSquareText, UserRound } from "lucide-react";
import { useState } from "react";

const ease = [.22, .61, .36, 1] as const;
const viewport = { once: true, amount: .16 } as const;
const headingLine: Variants = {
  hidden: { y: "110%" },
  visible: { y: 0 },
};
const reveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

const benefits = [
  { icon: Headset, first: "Quick", second: "Response" },
  { icon: Layers3, first: "Tailored", second: "Solutions" },
  { icon: CalendarDays, first: "Schedule", second: "a Meeting" },
] as const;

const fields = [
  { id: "name", name: "name", label: "Your name", icon: UserRound, type: "text", autoComplete: "name" },
  { id: "enquiry-email", name: "email", label: "Email address", icon: Mail, type: "email", autoComplete: "email" },
  { id: "enquiry-message", name: "message", label: "Tell us about the space", icon: MessageSquareText, type: "textarea" },
] as const;

export default function StudioEnquiry() {
  const reduced = Boolean(useReducedMotion());
  const [submitted, setSubmitted] = useState(false);
  const transition = (delay: number, duration = .68) => ({
    delay: reduced ? 0 : delay,
    duration: reduced ? 0 : duration,
    ease,
  });

  return (
    <section id="contact" className="studio-enquiry" aria-labelledby="enquiry-title">
      <div className="studio-enquiry__inner">
        <p className="studio-enquiry__eyebrow">Get in touch</p>
        <div className="studio-enquiry__grid">
          <motion.div
            className="studio-enquiry__intro"
            initial={reduced ? false : "hidden"}
            whileInView="visible"
            viewport={viewport}
          >
            <h2 id="enquiry-title" className="display-title">
              <span className="studio-enquiry__heading-line">
                <motion.span variants={headingLine} transition={transition(0, .82)} data-enquiry-reveal>Let’s begin</motion.span>
              </span>{" "}
              <span className="studio-enquiry__heading-line">
                <motion.em variants={headingLine} transition={transition(.12, .82)} data-enquiry-reveal>a conversation.</motion.em>
              </span>
            </h2>
            <motion.p className="studio-enquiry__summary" variants={reveal} transition={transition(.19)} data-enquiry-reveal>
              Tell us about your space, idea or project.<br />{" "}We’d love to explore it with you.
            </motion.p>
            <ul className="studio-enquiry__benefits">
              {benefits.map(({ icon: Icon, first, second }, index) => (
                <motion.li key={first} variants={reveal} transition={transition(.24 + index * .08)} data-enquiry-reveal>
                  <Icon strokeWidth={1.5} aria-hidden="true" />
                  <span>{first}<br />{second}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.form
            className="studio-enquiry__form"
            aria-labelledby="enquiry-form-title"
            initial={reduced ? false : "hidden"}
            whileInView="visible"
            viewport={viewport}
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <h3 id="enquiry-form-title" className="studio-enquiry__form-title">Send a consultation request</h3>
            <div className="studio-enquiry__fields">
              {fields.map(({ id, name, label, icon: Icon, type, ...attributes }, index) => (
                <motion.div
                  key={id}
                  className="studio-enquiry__field"
                  variants={reveal}
                  transition={transition(.08 + index * .09)}
                  data-enquiry-reveal
                >
                  <Icon className="studio-enquiry__field-icon" strokeWidth={1.65} aria-hidden="true" />
                  {type === "textarea" ? (
                    <textarea id={id} name={name} rows={3} placeholder=" " required />
                  ) : (
                    <input id={id} name={name} type={type} {...attributes} placeholder=" " required />
                  )}
                  <label htmlFor={id}>{label}</label>
                </motion.div>
              ))}
            </div>
            <motion.button
              type="submit"
              className="studio-enquiry__submit"
              variants={reveal}
              transition={transition(.36)}
              data-enquiry-reveal
            >
              {submitted ? (
                <>Request ready <Check size={23} aria-hidden="true" /></>
              ) : (
                <>Send enquiry <ArrowRight className="studio-enquiry__send-arrow" size={24} aria-hidden="true" /></>
              )}
            </motion.button>
            <span className="sr-only" role="status">{submitted ? "Request ready." : ""}</span>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
