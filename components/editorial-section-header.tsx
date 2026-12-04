"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { entranceLift, entranceMotion, entranceTransition } from "@/lib/entrance-motion";

const headingReveal: Variants = {
  hidden: { y: "106%" },
  visible: { y: 0 },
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

  return (
    <motion.header
      className="studio-editorial__header"
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={entranceMotion.viewport}
    >
      <motion.p className="studio-editorial__eyebrow" variants={entranceLift} transition={entranceTransition(reduced)} data-entrance-reveal>{eyebrow}</motion.p>
      <h2 id={id} className="studio-editorial__title display-title">
        <span className="studio-editorial__line">
          <motion.span
            variants={headingReveal}
            transition={entranceTransition(reduced, 1)}
            data-entrance-reveal
          >
            {title}
          </motion.span>
        </span>{" "}
        <span className="studio-editorial__line">
          <motion.em
            variants={headingReveal}
            transition={entranceTransition(reduced, 2)}
            data-entrance-reveal
          >
            {accent}
          </motion.em>
        </span>
      </h2>
      <div className="studio-editorial__support">
        <motion.p
          className="studio-editorial__summary"
          variants={entranceLift}
          transition={entranceTransition(reduced, 3)}
          data-entrance-reveal
        >
          {children}
        </motion.p>
        {action}
      </div>
    </motion.header>
  );
}
