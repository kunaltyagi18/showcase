"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { projects, type Project } from "@/lib/projects";
import { entranceOnView, entranceTransition } from "@/lib/entrance-motion";

type Direction = 1 | -1;
type Selection = { index: number; direction: Direction };

const ease = [.22, .61, .36, 1] as const;
const reveal = { opacity: 1, y: 0 };
const hidden = { opacity: 0, y: 16 };
const viewport = { once: true, amount: .18 } as const;
const headerReveal = { hidden, visible: reveal };
const formatNumber = (number: number) => String(number).padStart(2, "0");
const wrapIndex = (index: number) => (index + projects.length) % projects.length;

function ProjectFrame({ project, entering, reduced }: { project: Project; entering?: Direction; reduced: boolean }) {
  return (
    <>
      <motion.img
        src={project.image}
        alt=""
        draggable={false}
        decoding="async"
        initial={entering && !reduced ? { scale: 1.075 } : false}
        animate={{ scale: 1 }}
        transition={{ duration: reduced ? 0 : .96, ease }}
      />
      <div className="selected-work__caption">
        <motion.div
          initial={entering && !reduced ? { opacity: .45, x: 12 * entering, y: 8 } : false}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: reduced ? 0 : .86, ease }}
        >
          <h3 className="font-display">{project.title}</h3>
          <p>{project.meta}</p>
        </motion.div>
        <span className="selected-work__open" aria-hidden="true"><ArrowUpRight size={21} /></span>
      </div>
    </>
  );
}

export default function SelectedWork() {
  const reduced = Boolean(useReducedMotion());
  const featuredRef = useRef<HTMLAnchorElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const swiped = useRef(false);
  const loadingImages = useRef(new Set<number>());
  const nearViewport = useInView(featuredRef, { once: true, margin: "280px" });
  const [ready, setReady] = useState<number[]>([]);
  const [current, setCurrent] = useState(0);
  const [requested, setRequested] = useState<Selection>({ index: 0, direction: 1 });
  const [incoming, setIncoming] = useState<Selection | null>(null);

  const active = incoming?.index ?? current;
  const activeProject = projects[active];
  const nextPreview = wrapIndex(active + 1);
  const previous = wrapIndex(active - 1);
  const prevPreview = projects[previous].image === projects[nextPreview].image ? wrapIndex(previous - 1) : previous;
  const motionDuration = reduced ? 0 : .9;

  function preloadImage(index: number) {
    if (ready.includes(index) || loadingImages.current.has(index)) return;
    loadingImages.current.add(index);
    const asset = new Image();
    asset.src = projects[index].image;
    void asset.decode().catch(() => undefined).then(() => {
      loadingImages.current.delete(index);
      setReady((loaded) => loaded.includes(index) ? loaded : [...loaded, index]);
    });
  }

  useEffect(() => {
    if (!nearViewport) return;
    // Keep the initial request small. Other projects are fetched only when the
    // visitor previews or selects them.
    [current, nextPreview, prevPreview].forEach(preloadImage);
  }, [current, nearViewport, nextPreview, prevPreview, ready]);

  useEffect(() => {
    // Finish the visible wipe before starting the latest selection so the stage always has a base image.
    if (incoming || requested.index === current || !ready.includes(requested.index)) return;
    if (reduced) setCurrent(requested.index);
    else setIncoming(requested);
  }, [current, incoming, ready, reduced, requested]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  function select(index: number, direction?: Direction) {
    window.clearTimeout(hoverTimer.current);
    preloadImage(index);
    setRequested((previous) => ({
      index,
      direction: direction ?? (index < previous.index ? -1 : 1),
    }));
  }

  function advance(direction: Direction) {
    window.clearTimeout(hoverTimer.current);
    setRequested((previous) => {
      const index = wrapIndex(previous.index + direction);
      preloadImage(index);
      return { index, direction };
    });
  }

  function moveCursor(event: PointerEvent<HTMLAnchorElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const target = event.currentTarget;
    const bounds = target.getBoundingClientRect();
    const inset = 47;
    const x = Math.max(inset, Math.min(bounds.width - inset, event.clientX - bounds.left));
    const y = Math.max(inset, Math.min(bounds.height - inset, event.clientY - bounds.top));
    target.style.setProperty("--cursor-x", `${x}px`);
    target.style.setProperty("--cursor-y", `${y}px`);
    target.dataset.customCursor = "true";
  }

  return (
    <section id="work" aria-labelledby="selected-work-title" className="studio-light selected-work">
      <div className="selected-work__inner">
        <motion.header
          className="selected-work__header"
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={viewport}
        >
          <div>
            <motion.p className="selected-work__eyebrow" variants={headerReveal} transition={entranceTransition(reduced)} data-entrance-reveal>Selected work</motion.p>
            <motion.h2 id="selected-work-title" className="display-title" variants={headerReveal} transition={entranceTransition(reduced, 1)} data-entrance-reveal>
              Impressions<br /><em>that endure.</em>
            </motion.h2>
          </div>
          <div className="selected-work__intro">
            <motion.p variants={headerReveal} transition={entranceTransition(reduced, 2)} data-entrance-reveal>A curated collection of our most impactful projects, where art meets architecture and design leaves a lasting mark.</motion.p>
            <motion.a href="#contact" className="outline-link" variants={headerReveal} transition={entranceTransition(reduced, 3)} data-entrance-reveal>All 28 projects <ArrowUpRight size={17} aria-hidden="true" /></motion.a>
          </div>
        </motion.header>

        <div className="selected-work__grid">
          <div className="selected-work__visual">
            <motion.div
              className="selected-work__stage"
              {...entranceOnView(reduced, 1, hidden, reveal, .18)}
            >
              <button type="button" className="selected-work__peek selected-work__peek--prev" aria-label={`Feature ${projects[prevPreview].title}`} onClick={() => select(prevPreview, -1)}>
                <img src={projects[prevPreview].image} alt="" loading="lazy" decoding="async" draggable={false} />
              </button>
              <button type="button" className="selected-work__peek selected-work__peek--next" aria-label={`Feature ${projects[nextPreview].title}`} onClick={() => select(nextPreview, 1)}>
                <img src={projects[nextPreview].image} alt="" loading="lazy" decoding="async" draggable={false} />
              </button>
              <motion.a
                ref={featuredRef}
                id="featured-project"
                className="selected-work__feature"
                href={`/detail/${activeProject.slug}`}
                aria-label={`View project: ${activeProject.title}`}
                onPointerDown={() => { swiped.current = false; }}
                onPointerMove={moveCursor}
                onPointerLeave={(event) => { delete event.currentTarget.dataset.customCursor; }}
                onClick={(event) => { if (swiped.current && event.detail > 0) event.preventDefault(); }}
                onPanEnd={(event, { offset }) => {
                  if (event.pointerType !== "touch" || Math.abs(offset.x) < 45 || Math.abs(offset.x) <= Math.abs(offset.y) * 1.2) return;
                  swiped.current = true;
                  advance(offset.x < 0 ? 1 : -1);
                }}
              >
                <div className="selected-work__frame" aria-hidden={Boolean(incoming)}>
                  <ProjectFrame key={current} project={projects[current]} reduced={reduced} />
                </div>
                {incoming && (
                  <motion.div
                    key={incoming.index}
                    className="selected-work__frame selected-work__frame--incoming"
                    initial={{ clipPath: incoming.direction === 1 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }}
                    animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                    transition={{ duration: motionDuration, ease }}
                    onAnimationComplete={() => {
                      setCurrent(incoming.index);
                      setIncoming(null);
                    }}
                  >
                    <ProjectFrame project={activeProject} entering={incoming.direction} reduced={reduced} />
                  </motion.div>
                )}
                <span className="selected-work__cursor" aria-hidden="true">View Project</span>
              </motion.a>
            </motion.div>
            <motion.p className="selected-work__note" {...entranceOnView(reduced, 1, hidden, reveal, .18)}>Interior · Architecture · Art installation</motion.p>
          </div>

          <div className="selected-work__navigation" onPointerLeave={() => window.clearTimeout(hoverTimer.current)}>
            <motion.div className="selected-work__counter" {...entranceOnView(reduced, 1, hidden, reveal, .18)}>
              <span aria-live="polite">Project {formatNumber(active + 1)} / {formatNumber(projects.length)}</span>
              <span className="selected-work__counter-rule" aria-hidden="true" />
              <span>Selected 2026</span>
            </motion.div>
            <ul aria-label="Select a featured project">
              {projects.map((project, index) => (
                <motion.li
                  key={project.slug}
                  {...entranceOnView(reduced, index + 2, hidden, reveal, .18)}
                >
                  <button
                    type="button"
                    className="selected-work__row"
                    aria-pressed={active === index}
                    aria-controls="featured-project"
                    onPointerEnter={(event) => {
                      if (event.pointerType !== "mouse") return;
                      window.clearTimeout(hoverTimer.current);
                      hoverTimer.current = window.setTimeout(() => select(index), 95);
                    }}
                    onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
                    onClick={() => select(index)}
                  >
                    <span className="selected-work__row-number">{formatNumber(index + 1)}</span>
                    <span>{project.title}</span>
                    <ArrowRight size={20} aria-hidden="true" />
                  </button>
                </motion.li>
              ))}
            </ul>
            <motion.div className="selected-work__arrows" {...entranceOnView(reduced, 2, hidden, reveal, .18)}>
              <button type="button" aria-label="Previous project" aria-controls="featured-project" onClick={() => advance(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
              <button type="button" aria-label="Next project" aria-controls="featured-project" onClick={() => advance(1)}><ArrowRight size={20} aria-hidden="true" /></button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
