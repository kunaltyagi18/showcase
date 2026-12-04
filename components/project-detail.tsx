"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { entranceLift, entranceMotion, entranceOnView, entranceTransition } from "@/lib/entrance-motion";
import type { Project } from "@/lib/projects";

const detailReveal = { hidden: { opacity: 0, y: 24 }, visible: entranceLift.visible };

export default function ProjectDetail({ project, number = 1 }: { project?: Project; number?: number }) {
  const reduced = useReducedMotion();
  const group = { initial: reduced ? false as const : "hidden", whileInView: "visible", viewport: entranceMotion.viewport };
  const item = (step: number) => ({
    variants: detailReveal,
    transition: entranceTransition(reduced, step),
    "data-entrance-reveal": true,
  });

  return (
    <main className="texture studio-atmosphere min-h-screen text-foreground">
      <header className="mx-auto flex h-[4.8rem] w-[min(100%-2rem,1180px)] items-center justify-between border-b hairline">
        <a href="/" className="font-display text-xl uppercase tracking-[-.05em]">ARTXSITE<span className="text-accent" aria-hidden="true">.</span></a>
        <a href="/#work" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em]"><ArrowLeft size={15} /> Back to work</a>
      </header>
      {project ? (
        <motion.section {...group} className="mx-auto w-[min(100%-2rem,1180px)] py-16 md:py-24">
          <motion.p {...item(0)} className="eyebrow mb-5 text-muted">Portfolio detail / {String(number).padStart(2, "0")}</motion.p>
          <motion.h1 {...item(1)} className="display-title max-w-[18ch] text-[clamp(2.75rem,8vw,7rem)] leading-[.95]">{project.title}</motion.h1>
          <motion.p {...item(2)} className="mt-5 text-base leading-relaxed text-muted md:text-lg">{project.meta}</motion.p>
          <motion.div {...entranceOnView(reduced, 3, detailReveal.hidden)} className="image-wrap mt-8 aspect-[4/3] md:aspect-[16/9]">
            <img src={project.image} alt={project.title} />
          </motion.div>
          <motion.a {...entranceOnView(reduced, 1, detailReveal.hidden)} href="/#contact" className="outline-link mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.13em]">
            Start a project <ArrowUpRight size={15} />
          </motion.a>
        </motion.section>
      ) : (
        <>
          <motion.section {...group} className="mx-auto grid w-[min(100%-2rem,1180px)] gap-8 py-16 md:grid-cols-[1.15fr_.85fr] md:items-end md:py-28">
            <div>
              <motion.p {...item(0)} className="eyebrow mb-5 text-muted">Portfolio detail / 01</motion.p>
              <motion.h1 {...item(1)} className="detail-hero-title display-title text-[clamp(4rem,9vw,9rem)] leading-[.78]">Hotel Taj<br /><em className="font-normal text-accent">The Trees.</em></motion.h1>
              <motion.p {...item(2)} className="mt-8 max-w-md text-lg leading-7 text-muted">Space styling for a hospitality environment where the arrival, lobby, rooms and garden carry one connected story.</motion.p>
            </div>
            <motion.p {...item(3)} className="max-w-sm text-sm leading-6 text-muted">ARTXSITE’s approach brings together tactile materials, considered sightlines and a calm visual rhythm that lets the space speak.</motion.p>
          </motion.section>
          <section className="mx-auto grid w-[min(100%-2rem,1180px)] gap-4 md:grid-cols-[1.25fr_.75fr]">
            <motion.div {...entranceOnView(reduced, 0, detailReveal.hidden)} className="image-wrap aspect-[.95] md:aspect-[1.15]">
              <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=88" alt="Warm hotel lobby interior" />
            </motion.div>
            <div className="grid gap-4">
              <motion.div {...entranceOnView(reduced, 1, detailReveal.hidden)} className="image-wrap aspect-[1.2]">
                <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=88" alt="Sculptural art object" />
              </motion.div>
              <motion.div {...group} className="studio-panel flex items-end p-6 md:p-8">
                <div>
                  <motion.p {...item(1)} className="eyebrow text-muted">Scope</motion.p>
                  <motion.p {...item(2)} className="mt-4 max-w-xs text-xl leading-6">Art consultancy, curation, manufacture, installation and aftercare.</motion.p>
                  <motion.a {...item(3)} href="/#contact" className="outline-link mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.13em]">Start a project <ArrowUpRight size={15} /></motion.a>
                </div>
              </motion.div>
            </div>
          </section>
          <motion.section {...group} className="mx-auto grid w-[min(100%-2rem,1180px)] gap-8 py-24 md:grid-cols-[.8fr_1.2fr] md:py-36">
            <motion.p {...item(0)} className="eyebrow text-muted">The approach</motion.p>
            <div>
              <motion.h2 {...item(1)} className="detail-approach-title display-title text-[clamp(3.7rem,7vw,7rem)] leading-[.8]">A space can be<br /><span className="text-accent">a signature.</span></motion.h2>
              <motion.p {...item(2)} className="mt-8 max-w-xl text-lg leading-7 text-muted">We translate the property’s story into art direction, materials and moments that feel inevitable in the space — from the first arrival to the last detail.</motion.p>
            </div>
          </motion.section>
        </>
      )}
      <footer className="border-t hairline bg-canvas px-4 py-12 text-foreground">
        <motion.div {...group} className="mx-auto flex w-[min(100%,1180px)] flex-col justify-between gap-6 md:flex-row">
          <motion.div {...item(0)} className="font-display text-3xl uppercase">ARTXSITE<span className="text-accent" aria-hidden="true">.</span></motion.div>
          <motion.a {...item(1)} href="/" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.13em]">Return home <ArrowUpRight size={15} /></motion.a>
        </motion.div>
      </footer>
    </main>
  );
}
