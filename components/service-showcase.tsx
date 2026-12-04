"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Armchair, ArrowRight, ArrowUpRight, Box, Building2, Images, Layers3, Leaf, Sprout, Sun, UserRound } from "lucide-react";
import { useRef, useState } from "react";
import { entranceLift, entranceMotion, entranceOnView, entranceTransition } from "@/lib/entrance-motion";

const services = [
  { title: "Art consultancy", description: "Art strategy and theme for a hotel, office or campus", icon: UserRound, photo: "1600607687939-ce8a6c25118c" },
  { title: "Concept and design", description: "Theme and storytelling for the property", icon: Layers3, photo: "1600566753086-00f18fb6b3ea" },
  { title: "Manufacture and fabrication", description: "Sculptures in metal, stone, bronze, FRP and wood", icon: Box, photo: "1549490349-8643362247b5" },
  { title: "Garden and landscape sculpture", description: "Garden, lawn and courtyard sculptures", icon: Leaf, photo: "1600607687920-4e2a09cf159d" },
  { title: "Aesthetic and art lighting", description: "Sculpture lamps and statement chandeliers", icon: Sun, photo: "1531058020387-3be344556be6" },
  { title: "Architectural art and surfaces", description: "Decorative jaali screens and CNC-cut panels", icon: Building2, photo: "1497366754035-f200968a6e72" },
  { title: "Space styling and décor", description: "Styling with art objects, accessories and lighting", icon: Armchair, photo: "1600210492486-724fe5c67fb0" },
  { title: "Biophilic and green art", description: "Green walls and vertical gardens with art", icon: Sprout, photo: "1583845112203-454c84a0e1a6" },
  { title: "Art curation and sourcing", description: "Curated collections of paintings, prints and photography", icon: Images, photo: "1618221195710-dd6b41faaea6" },
] as const;

function ServiceCard({ service, index, reduced }: { service: (typeof services)[number]; index: number; reduced: boolean }) {
  const { title, description, icon: Icon, photo } = service;
  const cardRef = useRef<HTMLLIElement>(null);
  const [useFallback, setUseFallback] = useState(false);
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start end", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <motion.li
      ref={cardRef}
      className="service-showcase__item"
      {...entranceOnView(reduced, 1 + index % 2, { opacity: 0, y: 16 }, entranceLift.visible, .18)}
    >
      <a href="#contact" className="service-showcase__card">
        <motion.div className="service-showcase__media" style={reduced ? undefined : { y: parallax }}>
          <img
            src={useFallback ? "/hospitality-vignette.webp" : `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=840&q=86`}
            className={useFallback ? "service-showcase__fallback" : undefined}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setUseFallback(true)}
          />
        </motion.div>
        <div className="service-showcase__card-content">
          <div>
            <span className="service-showcase__icon"><Icon strokeWidth={1.4} aria-hidden="true" /></span>
            <h3 className="font-display">{title}</h3>
            <p>{description}</p>
          </div>
          <span className="service-showcase__card-arrow" aria-hidden="true"><ArrowRight size={19} /></span>
        </div>
      </a>
    </motion.li>
  );
}

export default function ServiceShowcase() {
  const reduced = Boolean(useReducedMotion());

  return (
    <section id="services" aria-labelledby="services-title" className="service-showcase">
      <div className="service-showcase__inner">
        <aside className="service-showcase__intro" aria-labelledby="services-title">
          <motion.div
            initial={reduced ? false : "hidden"}
            whileInView="visible"
            viewport={entranceMotion.viewport}
          >
            <motion.p className="service-showcase__eyebrow" variants={entranceLift} transition={entranceTransition(reduced)} data-entrance-reveal>Services</motion.p>
            <motion.h2 id="services-title" className="display-title" variants={entranceLift} transition={entranceTransition(reduced, 1)} data-entrance-reveal>
              <span>Design</span>{" "}<span>that</span>{" "}<em>resonates.</em>
            </motion.h2>
            <motion.p className="service-showcase__summary" variants={entranceLift} transition={entranceTransition(reduced, 2)} data-entrance-reveal>One team for art consultancy, curation, fabrication and installation.</motion.p>
            <motion.a className="service-showcase__explore" href="#contact" variants={entranceLift} transition={entranceTransition(reduced, 3)} data-entrance-reveal>Explore Services <ArrowUpRight size={19} aria-hidden="true" /></motion.a>
            <motion.p className="service-showcase__note" variants={entranceLift} transition={entranceTransition(reduced, 4)} data-entrance-reveal>Commission a single artwork, a site-specific installation, or a collection for an entire property.</motion.p>
          </motion.div>
        </aside>
        <ul className="service-showcase__grid" aria-label="Our services">
          {services.map((service, index) => <ServiceCard key={service.title} service={service} index={index} reduced={reduced} />)}
        </ul>
      </div>
    </section>
  );
}
