"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight, Armchair, Compass, Frame, LampFloor, PanelsTopLeft, Trees } from "lucide-react";
import { useRef, useState } from "react";

const specialties = [
  {
    title: "Hospitality",
    offerings: [
      { icon: Frame, name: "Lobbies & arrival", detail: "Statement art that sets the tone from the moment guests arrive." },
      { icon: Armchair, name: "Rooms & guest spaces", detail: "Art collections for suites, restaurants, bars, spas and event spaces." },
      { icon: Trees, name: "Gardens & pools", detail: "Sculpture, water features and poolside art that carry the hotel’s story outdoors." },
    ],
  },
  {
    title: "Corporate",
    offerings: [
      { icon: PanelsTopLeft, name: "Reception & brand walls", detail: "Lobby art and installations that reflect the organisation’s identity." },
      { icon: LampFloor, name: "Workplaces & galleries", detail: "Art for boardrooms, offices, experience centres and sales galleries." },
      { icon: Compass, name: "Campuses & public art", detail: "Sculpture for forecourts and gardens, plus art for CSR initiatives." },
    ],
  },
];


const ease = [.22, .61, .36, 1] as const;
const enterViewport = { once: true, amount: .18 } as const;
const lift: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};
const line: Variants = {
  hidden: { opacity: 0, y: "103%" },
  visible: { opacity: 1, y: "0%" },
};

export default function StudioSpecialties() {
  const reduced = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState({ group: 0, row: 0 });
  const artInView = useInView(art, { amount: .15 });
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], [7, -9]);

  return (
    <section aria-labelledby="specialists-title" className="studio-specialties py-12 text-foreground md:py-14">
      <span className="studio-specialties__foliage studio-specialties__foliage--top" aria-hidden="true" />
      <span className="studio-specialties__foliage studio-specialties__foliage--bottom" aria-hidden="true" />
      <div className="studio-specialties__content">
        <motion.div
          className="grid items-end gap-5 md:grid-cols-[1.55fr_.95fr] md:gap-12"
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={enterViewport}
        >
          <div>
            <motion.p variants={lift} transition={{ duration: reduced ? 0 : .42, ease }} data-specialties-reveal className="studio-intro-label mb-4">
              Specialists in hospitality and corporate spaces
            </motion.p>
            <h2 id="specialists-title" className="studio-specialties__title font-display">
              <span className="block overflow-hidden pb-[.13em]">
                <motion.span variants={line} transition={{ duration: reduced ? 0 : .62, delay: reduced ? 0 : .08, ease }} data-specialties-reveal className="block">A single story,</motion.span>
              </span>{" "}
              <span className="-mt-[.15em] block overflow-hidden pb-[.18em]">
                <motion.em variants={line} transition={{ duration: reduced ? 0 : .62, delay: reduced ? 0 : .24, ease }} data-specialties-reveal className="studio-specialties__accent block">carried through.</motion.em>
              </span>
              <span className="studio-specialties__flourish" aria-hidden="true" />
            </h2>
          </div>
          <motion.p variants={lift} transition={{ duration: reduced ? 0 : .5, delay: reduced ? 0 : .32, ease }} data-specialties-reveal className="studio-specialties__intro max-w-lg text-base leading-relaxed lg:mb-7 lg:text-lg xl:text-xl">
            We bring art, materials and objects together to give hotels and workplaces a distinct sense of place.
          </motion.p>
        </motion.div>

        <div ref={stage} className="studio-specialties__stage mt-6 grid items-center gap-5 sm:grid-cols-2 lg:mt-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.14fr)_minmax(0,1fr)] lg:gap-4 xl:gap-7">
          <motion.div
            ref={art}
            className="studio-specialties__visual mx-auto w-full max-w-[34rem] sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1"
            initial={reduced ? false : { opacity: 0, y: 18, scale: .96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={enterViewport}
            transition={{ duration: reduced ? 0 : .86, delay: reduced ? 0 : .42, ease }}
            data-specialties-reveal
          >
            <span className="studio-specialties__halo" aria-hidden="true" />
            <span className="studio-specialties__podium" aria-hidden="true" />
            <motion.div className="studio-specialties__art" style={reduced ? undefined : { y: artY }} data-specialties-reveal>
              <div className="studio-specialties__float h-full w-full" data-floating={artInView}>
                <img
                  src="/hospitality-vignette.webp"
                  alt="Interior vignette with an oak screen, a plaster arch and an olive lounge chair"
                  width={850}
                  height={1133}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>

          {specialties.map(({ title, offerings }, side) => (
            <motion.article
              key={title}
              className={side === 0 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-3 lg:row-start-1"}
              initial={reduced ? false : "hidden"}
              whileInView="visible"
              viewport={enterViewport}
              variants={{ visible: { transition: { delayChildren: reduced ? 0 : .62 + side * .09, staggerChildren: reduced ? 0 : .13 } } }}
            >
              <motion.h3 variants={lift} transition={{ duration: reduced ? 0 : .38, ease }} data-specialties-reveal className="studio-specialties__category mb-4 text-base font-semibold uppercase tracking-[.19em] xl:text-lg">
                {title}
              </motion.h3>
              <ul className="grid gap-3 xl:gap-4">
                {offerings.map(({ icon: Icon, name, detail }, row) => (
                  <motion.li
                    key={name}
                    variants={{
                      hidden: { opacity: 0, x: side === 0 ? -18 : 18 },
                      visible: { opacity: 1, x: 0 },
                    }}
                    transition={{ duration: reduced ? 0 : .62, ease }}
                    data-specialties-reveal
                  >
                    <button
                      type="button"
                      aria-pressed={selection.group === side && selection.row === row}
                      onClick={() => setSelection({ group: side, row })}
                      className="studio-specialties__item flex w-full items-center gap-3 px-3 py-3 text-left xl:gap-5 xl:px-5 xl:py-4"
                    >
                      <span className="studio-specialties__icon grid size-11 shrink-0 place-items-center rounded-xl xl:size-[3.7rem]">
                        <Icon size={25} strokeWidth={1.45} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-semibold xl:text-lg">{name}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-[#d5ccc5]">{detail}</span>
                      </span>
                      <span className="studio-specialties__arrow grid size-8 shrink-0 place-items-center rounded-full xl:size-9">
                        <ArrowRight size={19} aria-hidden="true" />
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
