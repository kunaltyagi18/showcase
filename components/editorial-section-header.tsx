"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const editorialMotion = {
  ease: [.22, .61, .36, 1],
  viewport: { once: true, amount: .16 },
  headingDuration: .76,
  headingStagger: .12,
  summaryDuration: .67,
  summaryDelay: .18,
  cardDuration: .68,
  cardStagger: .055,
  rowStagger: .1,
} as const;

const headingReveal: Variants = {
  hidden: { y: "106%" },
  visible: { y: 0 },
};

export const editorialReveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

type EditorialSectionHeaderProps = {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  children: ReactNode;
  action?: ReactNode;
};

export default function EditorialSectionHeader({ id, eyebrow, title, accent, children, action }: EditorialSectionHeaderProps) {
  const reduced = Boolean(useReducedMotion());
  const { ease, viewport, headingDuration, headingStagger, summaryDuration, summaryDelay } = editorialMotion;

  return (
    <motion.header
      className="studio-editorial__header"
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={viewport}
    >
      <p className="studio-editorial__eyebrow">{eyebrow}</p>
      <h2 id={id} className="studio-editorial__title display-title">
        <span className="studio-editorial__line">
          <motion.span
            variants={headingReveal}
            transition={{ duration: reduced ? 0 : headingDuration, ease }}
            data-editorial-reveal
          >
            {title}
          </motion.span>
        </span>{" "}
        <span className="studio-editorial__line">
          <motion.em
            variants={headingReveal}
            transition={{ duration: reduced ? 0 : headingDuration, delay: reduced ? 0 : headingStagger, ease }}
            data-editorial-reveal
          >
            {accent}
          </motion.em>
        </span>
      </h2>
      <div className="studio-editorial__support">
        <motion.p
          className="studio-editorial__summary"
          variants={editorialReveal}
          transition={{ duration: reduced ? 0 : summaryDuration, delay: reduced ? 0 : summaryDelay, ease }}
          data-editorial-reveal
        >
          {children}
        </motion.p>
        {action}
      </div>
    </motion.header>
  );
}
