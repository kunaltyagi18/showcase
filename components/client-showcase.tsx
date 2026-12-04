"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { clientLogos, type ClientLogo } from "@/lib/client-logos";
import { entranceLift, entranceMotion, entranceTransition } from "@/lib/entrance-motion";
import EditorialSectionHeader from "./editorial-section-header";

const rows = [clientLogos.slice(0, 6), clientLogos.slice(6)];

function Logo({ client }: { client: ClientLogo }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <span className="client-showcase__fallback">{client.name}</span>
  ) : (
    <img src={client.image} alt={client.name} loading="lazy" decoding="async" draggable={false} onError={() => setFailed(true)} />
  );
}

export default function ClientShowcase() {
  const marquees = useRef<HTMLDivElement>(null);
  const inView = useInView(marquees, { amount: .15 });
  const reduced = Boolean(useReducedMotion());

  return (
    <section id="clients" className="studio-editorial client-showcase" aria-labelledby="client-showcase-title">
      <div className="studio-editorial__inner">
        <EditorialSectionHeader
          id="client-showcase-title"
          eyebrow="Trusted by"
          title="Good company"
          accent="keeps good company."
          action={
            <motion.div className="client-showcase__actions" variants={entranceLift} transition={entranceTransition(reduced, 4)} data-entrance-reveal>
              <a href="#contact" className="client-showcase__link outline-link">All Clients <ArrowUpRight size={18} aria-hidden="true" /></a>
            </motion.div>
          }
        >
          We’re proud to collaborate with industry leaders across hospitality, corporate, real estate and more.
        </EditorialSectionHeader>

        <div ref={marquees} className="client-showcase__marquees" data-running={inView && !reduced}>
          {rows.map((row, rowIndex) => (
            <motion.div
              key={row[0].name}
              className="client-showcase__marquee"
              initial={reduced ? false : "hidden"}
              whileInView="visible"
              viewport={entranceMotion.viewport}
            >
              <div className="client-showcase__track" data-reverse={rowIndex === 1}>
                {[false, true].map((duplicate) => (
                  <ul
                    key={duplicate ? "duplicate" : "original"}
                    className="client-showcase__group"
                    aria-hidden={duplicate || undefined}
                    aria-label={duplicate ? undefined : `Clients, row ${rowIndex + 1}`}
                  >
                    {row.map((client, index) => (
                      <motion.li
                        key={client.name}
                        className="studio-editorial__tile client-showcase__card"
                        variants={entranceLift}
                        transition={entranceTransition(reduced, index + rowIndex)}
                        data-entrance-reveal
                      >
                        <Logo client={client} />
                      </motion.li>
                    ))}
                  </ul>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
