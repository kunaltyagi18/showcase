"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, CalendarDays, Check, Headset, Layers3, Mail, MessageSquareText, UserRound } from "lucide-react";
import { useState } from "react";
import { entranceLift, entranceMotion, entranceOnView, entranceTransition } from "@/lib/entrance-motion";

const headingLine: Variants = {
  hidden: { y: "110%" },
  visible: { y: 0 },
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

  return (
    <section id="contact" className="studio-enquiry" aria-labelledby="enquiry-title">
      <div className="studio-enquiry__inner">
        <motion.p className="studio-enquiry__eyebrow" {...entranceOnView(reduced)}>Get in touch</motion.p>
        <div className="studio-enquiry__grid">
          <motion.div
            className="studio-enquiry__intro"
            initial={reduced ? false : "hidden"}
            whileInView="visible"
            viewport={entranceMotion.viewport}
          >
            <h2 id="enquiry-title" className="display-title">
              <span className="studio-enquiry__heading-line">
                <motion.span variants={headingLine} transition={entranceTransition(reduced, 1)} data-entrance-reveal>Let’s begin</motion.span>
              </span>{" "}
              <span className="studio-enquiry__heading-line">
                <motion.em variants={headingLine} transition={entranceTransition(reduced, 2)} data-entrance-reveal>a conversation.</motion.em>
              </span>
            </h2>
            <motion.p className="studio-enquiry__summary" variants={entranceLift} transition={entranceTransition(reduced, 3)} data-entrance-reveal>
              Tell us about your space, idea or project.<br />{" "}We’d love to explore it with you.
            </motion.p>
            <ul className="studio-enquiry__benefits">
              {benefits.map(({ icon: Icon, first, second }, index) => (
                <motion.li key={first} variants={entranceLift} transition={entranceTransition(reduced, 4 + index)} data-entrance-reveal>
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
            viewport={entranceMotion.viewport}
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <motion.h3 id="enquiry-form-title" className="studio-enquiry__form-title" variants={entranceLift} transition={entranceTransition(reduced)} data-entrance-reveal>Send a consultation request</motion.h3>
            <div className="studio-enquiry__fields">
              {fields.map(({ id, name, label, icon: Icon, type, ...attributes }, index) => (
                <motion.div
                  key={id}
                  className="studio-enquiry__field"
                  variants={entranceLift}
                  transition={entranceTransition(reduced, 1 + index)}
                  data-entrance-reveal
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
              variants={entranceLift}
              transition={entranceTransition(reduced, 4)}
              data-entrance-reveal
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
