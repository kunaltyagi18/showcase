"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { entranceMotion, entranceTransition } from "@/lib/entrance-motion";

// Demo figures supplied for the current mockup.
const statistics = [
  { label: "Years of Experience", value: 15 },
  { label: "Projects Delivered", value: 250 },
  { label: "Happy Clients", value: 100 },
  { label: "Cities Reached", value: 20 },
];

function Statistic({ label, value, index, animateCount }: (typeof statistics)[number] & {
  index: number;
  animateCount: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animateCount) return;
    const animation = animate(0, value, {
      ...entranceTransition(false, index),
      onUpdate: (current) => setCount(Math.round(current)),
    });
    return () => animation.stop();
  }, [animateCount, index, value]);

  return (
    <div className="studio-stats__item">
      <dt className="studio-stats__label">{label}</dt>
      <dd className="studio-stats__value font-display">
        <span aria-hidden="true" className="motion-reduce:hidden">{count}+</span>
        <span className="sr-only motion-reduce:not-sr-only">{value}+</span>
      </dd>
    </div>
  );
}

export default function StudioStats() {
  const strip = useRef<HTMLElement>(null);
  const inView = useInView(strip, entranceMotion.viewport);
  const reduced = useReducedMotion();

  return (
    <section ref={strip} className="studio-light studio-stats" aria-label="ArtXsite in numbers">
      <dl className="studio-intro-wrap studio-stats__grid">
        {statistics.map((statistic, index) => (
          <Statistic key={statistic.label} {...statistic} index={index} animateCount={inView && !reduced} />
        ))}
      </dl>
    </section>
  );
}
