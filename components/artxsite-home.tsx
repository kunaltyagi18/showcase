"use client";

import { AnimatePresence, motion, MotionConfig, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight, Check, Compass, Layers3, Menu, MessageCircle, MessagesSquare, X } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { entranceLift, entranceMotion, entranceOnView, entranceTransition } from "@/lib/entrance-motion";
import StudioHero from "./studio-hero";
import StudioStats from "./studio-stats";
import MaterialsGallery from "./materials-gallery";
import StudioSpecialties from "./studio-specialties";
import SelectedWork from "./selected-work";
import ClientShowcase from "./client-showcase";
import StudioEnquiry from "./studio-enquiry";
import ServiceShowcase from "./service-showcase";

const navigationItems = ["work", "services", "process", "about", "clients", "contact"];

const studioReasons = [
  { icon: Compass, title: "Art shaped by the site", description: "We develop an art direction around the architecture, the people using it, and the character of the place." },
  { icon: Layers3, title: "One team through installation", description: "Curation, fabrication and installation stay connected so decisions made early carry through to the finished work." },
  { icon: MessagesSquare, title: "A process you can take part in", description: "We review concepts and material samples with you at key points, while there’s still room to refine the work." },
];

const whyPhotos = [
  { id: "1600607687920-4e2a09cf159d", alt: "Living space with a warm, softly lit palette", className: "col-span-7" },
  { id: "1600566753086-00f18fb6b3ea", alt: "Close view of interior finishes and architectural details", className: "col-span-5" },
  { id: "1618221195710-dd6b41faaea6", alt: "Interior styling with layered furnishings", className: "col-span-5" },
  { id: "1600210492486-724fe5c67fb0", alt: "Contemporary lounge with natural materials", className: "col-span-7" },
];

const aboutItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};
const aboutHeadline: Variants = {
  hidden: { y: "105%" },
  visible: { y: "0%" },
};
const reasonIntro = { hidden: { opacity: 0, y: 24 }, visible: entranceLift.visible };

function StudioPhoto({ id, alt, index }: { id: string; alt: string; index: number }) {
  const reduced = useReducedMotion();

  function moveHighlight(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const photo = event.currentTarget;
    const bounds = photo.getBoundingClientRect();
    photo.style.setProperty("--highlight-x", `${event.clientX - bounds.left}px`);
    photo.style.setProperty("--highlight-y", `${event.clientY - bounds.top}px`);
    photo.dataset.highlight = "true";
  }

  return (
    <motion.div
      className="studio-photo group relative h-full overflow-hidden bg-panel"
      onPointerMove={moveHighlight}
      onPointerLeave={(event) => { delete event.currentTarget.dataset.highlight; }}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: .24 }}
    >
      <motion.div
        className="h-full"
        variants={{
          hidden: { clipPath: index % 2 === 0 ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)", scale: 1.06 },
          visible: { clipPath: "inset(0% 0% 0% 0%)", scale: 1 },
        }}
        transition={entranceTransition(reduced, index)}
        data-entrance-reveal
      >
        <img
          src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1100&q=87`}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
        />
      </motion.div>
      {!reduced && (
        <motion.span
          aria-hidden="true"
          className="studio-photo__sweep"
          variants={{ hidden: { x: "-125%" }, visible: { x: "280%" } }}
          transition={entranceTransition(false, index + 1)}
        />
      )}
      <span aria-hidden="true" className="studio-photo__highlight" />
      <span aria-hidden="true" className="studio-photo__hover-sweep" />
    </motion.div>
  );
}

export default function ArtxsiteHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroBehindNav, setHeroBehindNav] = useState(true);
  const headerRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const hero = document.getElementById("studio-hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setHeroBehindNav(entry.isIntersecting);
    }, { rootMargin: "-77px 0px 0px 0px" });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    const closeOnOutsidePress = (event: globalThis.PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };

    desktop.addEventListener("change", closeOnDesktop);
    document.addEventListener("pointerdown", closeOnOutsidePress);
    document.addEventListener("keydown", closeOnEscape);
    closeOnDesktop();

    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const goTo = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <MotionConfig reducedMotion="user">
      <div className="texture overflow-clip bg-canvas text-foreground">
        <header ref={headerRef} className="studio-nav fixed inset-x-0 top-0 z-50" data-over-hero={heroBehindNav && !menuOpen}>
          <div className="mx-auto flex h-[4.8rem] w-[min(100%-2rem,1180px)] items-center justify-between">
            <a href="#home" onClick={() => setMenuOpen(false)} className="font-display text-xl uppercase tracking-[-.05em]">ARTXSITE<span className="text-accent" aria-hidden="true">.</span></a>
            <nav className="hidden items-center gap-7 md:flex">{navigationItems.map((item) => <button key={item} onClick={() => goTo(item)} className="outline-link text-[.68rem] font-semibold uppercase tracking-[.12em]">{item}</button>)}<button onClick={() => goTo("contact")} className="studio-button rounded-full px-4 py-2 text-[.68rem] font-semibold uppercase tracking-[.12em]">Get a quote</button></nav>
            <button
              ref={menuToggleRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "studio-mobile-nav" : undefined}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-11 place-items-center rounded-full border hairline md:hidden"
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                id="studio-mobile-nav"
                aria-label="Mobile navigation"
                initial={reduceMotion ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
                transition={{ duration: reduceMotion ? 0 : .2, ease: "easeOut" }}
                className="studio-nav__dropdown md:hidden"
              >
                {navigationItems.map((item) => (
                  <button key={item} type="button" onClick={() => goTo(item)} className="studio-nav__dropdown-link">
                    {item}
                  </button>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main id="home">
          <StudioHero />
          <StudioStats />

          <section
            id="about"
            aria-labelledby="about-title"
            className="studio-light studio-about py-20 md:py-28"
          >
            <div className="studio-intro-wrap grid items-center gap-12 md:grid-cols-2 lg:gap-[6%]">
            <motion.div
              className="md:col-start-2 md:row-start-1"
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: .25 }}
            >
              <motion.p variants={aboutItem} transition={entranceTransition(reduceMotion)} data-entrance-reveal className="studio-intro-label mb-5">About us</motion.p>
              <h2 id="about-title" className="studio-intro-title">
                <span className="block overflow-hidden pb-[.09em]">
                  <motion.span variants={aboutHeadline} transition={entranceTransition(reduceMotion, 1)} data-entrance-reveal className="block">We find the story</motion.span>
                </span>{" "}
                <span className="block overflow-hidden pb-[.09em]">
                  <motion.span variants={aboutHeadline} transition={entranceTransition(reduceMotion, 2)} data-entrance-reveal className="block text-accent">in every space.</motion.span>
                </span>
              </h2>
              <motion.p variants={aboutItem} transition={entranceTransition(reduceMotion, 3)} data-entrance-reveal className="mt-6 max-w-xl text-base leading-relaxed text-muted lg:text-lg">
                Every hotel, office and campus has a story. We find it, give it a theme, and carry it through every lobby, room, wall and garden, in the material that suits it best.
              </motion.p>
              <motion.div variants={aboutItem} transition={entranceTransition(reduceMotion, 4)} data-entrance-reveal className="mt-7 grid gap-5 border-t hairline pt-5 sm:grid-cols-[1.15fr_.85fr] sm:items-start">
                <div>
                  <ul className="grid gap-3">
                    <li className="flex items-center gap-2 text-sm"><Check size={16} className="shrink-0 text-accent" aria-hidden="true" /> Art direction and curation</li>
                    <li className="flex items-center gap-2 text-sm"><Check size={16} className="shrink-0 text-accent" aria-hidden="true" /> Fabrication and installation</li>
                  </ul>
                  <motion.a href="#why-choose-us" variants={aboutItem} transition={entranceTransition(reduceMotion, 5)} data-entrance-reveal className="mt-6 inline-flex items-center gap-3 studio-button px-5 py-3 text-sm font-semibold">
                    Read more <ArrowUpRight size={15} aria-hidden="true" />
                  </motion.a>
                </div>
                <div className="text-sm sm:border-l sm:hairline sm:pl-5">
                  <p className="text-muted">Have a project in mind?</p>
                  <motion.a href="#contact" variants={aboutItem} transition={entranceTransition(reduceMotion, 6)} data-entrance-reveal className="outline-link mt-2 inline-flex items-center gap-2 font-semibold text-accent">Talk to the studio <ArrowUpRight size={14} aria-hidden="true" /></motion.a>
                </div>
              </motion.div>
            </motion.div>
            <motion.div
              {...entranceOnView(reduceMotion, 1, { opacity: 0, x: -16 }, { opacity: 1, x: 0 }, .2)}
              className="studio-about-photos relative pb-[24%] pr-[17%] md:col-start-1 md:row-start-1"
            >
              <div className="aspect-[5/4]">
                <StudioPhoto id="1600607687939-ce8a6c25118c" alt="A softly lit interior with natural finishes" index={0} />
              </div>
              <div className="studio-about-photo-frame absolute bottom-0 right-0 aspect-[5/4] w-[60%] border-[6px] border-surface shadow-soft md:border-8">
                <StudioPhoto id="1618221195710-dd6b41faaea6" alt="A closer view of interior materials and styling" index={2} />
              </div>
              <p className="studio-about-note hidden md:block">Art and space</p>
              <motion.a href="#process" {...entranceOnView(reduceMotion, 3)} className="absolute bottom-[20%] left-[21%] z-10 grid size-24 place-content-center gap-1 studio-button rounded-full border-2 text-center text-xs font-semibold shadow-soft md:size-28">
                Our process <ArrowUpRight size={15} className="mx-auto" aria-hidden="true" />
              </motion.a>
            </motion.div>
            </div>
          </section>

          <StudioSpecialties />

          <section id="why-choose-us" aria-labelledby="why-choose-title" className="studio-light studio-why relative border-y hairline py-16 md:py-20">
            <span id="process" aria-hidden="true" className="pointer-events-none absolute left-0 top-0 scroll-mt-[4.8rem]" />
            <div className="studio-intro-wrap grid items-center gap-10 md:grid-cols-[.85fr_1.15fr] lg:gap-[6%]">
              <div>
                <motion.div initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={entranceMotion.viewport}>
                  <motion.p className="studio-intro-label mb-5" variants={reasonIntro} transition={entranceTransition(reduceMotion)} data-entrance-reveal>Why choose us</motion.p>
                  <motion.h2 id="why-choose-title" className="studio-intro-title" variants={reasonIntro} transition={entranceTransition(reduceMotion, 1)} data-entrance-reveal>
                    From first concept<br />to <span className="text-accent">final placement.</span>
                  </motion.h2>
                  <motion.p className="mt-5 max-w-lg text-base leading-relaxed text-muted lg:text-lg" variants={reasonIntro} transition={entranceTransition(reduceMotion, 2)} data-entrance-reveal>A look at how we bring a project together, from understanding the site to putting the work in place.</motion.p>
                </motion.div>
                <div className="mt-8 border-t hairline">
                  {studioReasons.map(({ icon: Icon, title, description }, index) => (
                    <motion.div key={title} {...entranceOnView(reduceMotion, index + 1, reasonIntro.hidden, reasonIntro.visible, .1)} className="group flex gap-4 border-b hairline py-5">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent/15 text-accent transition-colors group-hover:bg-accent/30 group-hover:text-foreground lg:size-14">
                        <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold">{title}</h3>
                        <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-12 grid-rows-[1fr_1.13fr] gap-2 md:gap-4" style={{ aspectRatio: "1.1" }}>
                {whyPhotos.map(({ id, alt, className }, index) => (
                  <div key={id} className={className}>
                    <StudioPhoto id={id} alt={alt} index={index} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <SelectedWork />

          <ServiceShowcase />

          <MaterialsGallery />

          <ClientShowcase />

          <StudioEnquiry />
        </main>

        <footer className="border-t hairline bg-canvas px-4 py-12">
          <motion.div
            className="mx-auto grid w-[min(100%,1180px)] gap-10 border-b hairline pb-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]"
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={entranceMotion.viewport}
          >
            <motion.div variants={entranceLift} transition={entranceTransition(reduceMotion)} data-entrance-reveal>
              <div className="font-display text-4xl uppercase tracking-[-.07em]">ARTXSITE<span className="text-accent" aria-hidden="true">.</span></div>
              <p className="mt-5 max-w-xs text-sm leading-5 text-muted">Art consultancy and space beautification for hospitality and corporate spaces, indoors and outdoors.</p>
            </motion.div>
            <motion.div variants={entranceLift} transition={entranceTransition(reduceMotion, 1)} data-entrance-reveal>
              <p className="eyebrow mb-4 text-muted">Explore</p>
              {["Work", "Services", "Process", "About", "Clients"].map((item) => <button key={item} onClick={() => goTo(item.toLowerCase())} className="block py-1 text-sm hover:text-accent">{item}</button>)}
            </motion.div>
            <motion.div variants={entranceLift} transition={entranceTransition(reduceMotion, 2)} data-entrance-reveal>
              <p className="eyebrow mb-4 text-muted">Follow</p>
              <a href="https://www.instagram.com/" className="block py-1 text-sm hover:text-accent">Instagram</a>
              <a href="https://www.linkedin.com/" className="block py-1 text-sm hover:text-accent">LinkedIn</a>
              <a href="https://www.youtube.com/" className="block py-1 text-sm hover:text-accent">YouTube</a>
            </motion.div>
            <motion.div variants={entranceLift} transition={entranceTransition(reduceMotion, 3)} data-entrance-reveal>
              <p className="eyebrow mb-4 text-muted">Contact</p>
              <a href="tel:+919990949999" className="block py-1 text-sm hover:text-accent">+91 99909 49999</a>
              <p className="mt-2 text-sm leading-5 text-muted">B 88, Sector 88, Noida 201305,<br />Uttar Pradesh, India</p>
            </motion.div>
          </motion.div>
          <motion.div className="mx-auto flex w-[min(100%,1180px)] flex-col justify-between gap-4 pt-6 text-xs text-muted md:flex-row" {...entranceOnView(reduceMotion, 1)}>
            <span>© 2026 ARTXSITE — a Design O Vista inspired demo.</span>
            <span>Everything aesthetic, one partner.</span>
          </motion.div>
        </footer>
        {!heroBehindNav && (
          <a href="https://wa.me/919990949999" aria-label="Chat with ARTXSITE on WhatsApp" className="fixed bottom-5 right-5 z-40 studio-button rounded-full p-4 shadow-soft motion-safe:hover:scale-105"><MessageCircle size={19} /></a>
        )}
      </div>
    </MotionConfig>
  );
}
