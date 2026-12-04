"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export default function ProjectDetail({ project, number = 1 }: { project?: Project; number?: number }) {
  return (
    <main className="texture studio-atmosphere min-h-screen text-foreground">
      <header className="mx-auto flex h-[4.8rem] w-[min(100%-2rem,1180px)] items-center justify-between border-b hairline"><a href="/" className="font-display text-xl uppercase tracking-[-.05em]">ARTXSITE<span className="text-accent" aria-hidden="true">.</span></a><a href="/#work" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em]"><ArrowLeft size={15} /> Back to work</a></header>
      {project ? (
        <section className="mx-auto w-[min(100%-2rem,1180px)] py-16 md:py-24">
          <p className="eyebrow mb-5 text-muted">Portfolio detail / {String(number).padStart(2, "0")}</p>
          <h1 className="display-title max-w-[18ch] text-[clamp(2.75rem,8vw,7rem)] leading-[.95]">{project.title}</h1>
          <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{project.meta}</p>
          <div className="image-wrap mt-8 aspect-[4/3] md:aspect-[16/9]">
            <img src={project.image} alt={project.title} />
          </div>
          <a href="/#contact" className="outline-link mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.13em]">Start a project <ArrowUpRight size={15} /></a>
        </section>
      ) : (
        <>
      <section className="mx-auto grid w-[min(100%-2rem,1180px)] gap-8 py-16 md:grid-cols-[1.15fr_.85fr] md:items-end md:py-28"><motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}><p className="eyebrow mb-5 text-muted">Portfolio detail / 01</p><h1 className="display-title text-[clamp(4rem,9vw,9rem)] leading-[.78]">Hotel Taj<br /><em className="font-normal text-accent">The Trees.</em></h1><p className="mt-8 max-w-md text-lg leading-7 text-muted">Space styling for a hospitality environment where the arrival, lobby, rooms and garden carry one connected story.</p></motion.div><p className="max-w-sm text-sm leading-6 text-muted">ARTXSITE’s approach brings together tactile materials, considered sightlines and a calm visual rhythm that lets the space speak.</p></section>
      <section className="mx-auto grid w-[min(100%-2rem,1180px)] gap-4 md:grid-cols-[1.25fr_.75fr]"><div className="image-wrap aspect-[.95] md:aspect-[1.15]"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=88" alt="Warm hotel lobby interior" /></div><div className="grid gap-4"><div className="image-wrap aspect-[1.2]"><img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=88" alt="Sculptural art object" /></div><div className="studio-panel flex items-end p-6 md:p-8"><div><p className="eyebrow text-muted">Scope</p><p className="mt-4 max-w-xs text-xl leading-6">Art consultancy, curation, manufacture, installation and aftercare.</p><a href="/#contact" className="outline-link mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.13em]">Start a project <ArrowUpRight size={15} /></a></div></div></div></section>
      <section className="mx-auto grid w-[min(100%-2rem,1180px)] gap-8 py-24 md:grid-cols-[.8fr_1.2fr] md:py-36"><p className="eyebrow text-muted">The approach</p><div><h2 className="display-title text-[clamp(3.7rem,7vw,7rem)] leading-[.8]">A space can be<br /><span className="text-accent">a signature.</span></h2><p className="mt-8 max-w-xl text-lg leading-7 text-muted">We translate the property’s story into art direction, materials and moments that feel inevitable in the space — from the first arrival to the last detail.</p></div></section>
        </>
      )}
      <footer className="border-t hairline bg-canvas px-4 py-12 text-foreground"><div className="mx-auto flex w-[min(100%,1180px)] flex-col justify-between gap-6 md:flex-row"><div className="font-display text-3xl uppercase">ARTXSITE<span className="text-accent" aria-hidden="true">.</span></div><a href="/" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.13em]">Return home <ArrowUpRight size={15} /></a></div></footer>
    </main>
  );
}
