"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { Images, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { HeroFilmRenderer } from "@/lib/hero-film-renderer";
import { filmImageSource } from "@/lib/hero-film-scenes";

const slides = ["lobby", "sculpture-garden", "gallery-lounge", "sculpture-lobby"] as const;
const slideInterval = 5000;
const imageSizes = "max(100vw, 178svh, 64rem)";

function imageSources(name: (typeof slides)[number]) {
  return {
    src: `/hero/${name}.webp`,
    srcSet: `/hero/${name}-960.webp 960w, /hero/${name}.webp 1672w`,
    sizes: imageSizes,
  };
}

function restoreHeroScroll(section: HTMLElement | null, frame: HTMLDivElement | null) {
  if (!frame || section?.dataset.filmScroll !== "true") return;
  // Remove the distance consumed by the sticky frame before removing the scroll track.
  const offset = frame.getBoundingClientRect().top - section.getBoundingClientRect().top;
  if (offset > 0) window.scrollTo({ top: window.scrollY - offset, behavior: "instant" });
}

export default function StudioHeroMedia({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const firstImageRef = useRef<HTMLImageElement>(null);
  const nextImageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const filmRenderer = useRef<HeroFilmRenderer | null>(null);
  const inView = useInView(mediaRef, { amount: .15 });
  const reduced = useReducedMotion();
  const [pageVisible, setPageVisible] = useState(true);
  const [firstReady, setFirstReady] = useState(false);
  const [frames, setFrames] = useState<{ current: number; previous: number | null }>({ current: 0, previous: null });
  const [showFilm, setShowFilm] = useState(false);
  const [filmRequested, setFilmRequested] = useState(false);
  const [filmStatus, setFilmStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const [contextRevision, setContextRevision] = useState(0);
  const [posterReady, setPosterReady] = useState(false);
  const next = (frames.current + 1) % slides.length;
  const rotate = !showFilm && !reduced && pageVisible && inView && firstReady;
  const usePoster = reduced || filmStatus === "unavailable";
  const scrollFilm = showFilm && !reduced && filmStatus === "ready";

  useEffect(() => {
    if (firstImageRef.current?.complete) setFirstReady(true);

    function updateVisibility() {
      setPageVisible(document.visibilityState === "visible");
    }

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (!rotate) return;
    let cancelled = false;
    let timer = window.setTimeout(advance, slideInterval);

    async function advance() {
      const image = nextImageRef.current;
      if (!image) return;

      try {
        await image.decode();
      } catch {
        if (!cancelled) timer = window.setTimeout(advance, slideInterval);
        return;
      }

      if (!cancelled) setFrames({ current: next, previous: frames.current });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [frames.current, next, rotate]);

  useEffect(() => {
    if (!showFilm) return;
    const slides = mediaRef.current?.querySelectorAll(".studio-hero__slide") ?? [];
    const animations = Array.from(slides).flatMap(slide => slide.getAnimations({ subtree: true }))
      .filter(animation => animation.playState === "running");
    animations.forEach(animation => animation.pause());
    return () => animations.forEach(animation => {
      if (animation.playState === "paused") animation.play();
    });
  }, [showFilm]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!filmRequested || reduced || !canvas) return;

    const controller = new AbortController();
    setFilmStatus("loading");

    function release() {
      controller.abort();
      filmRenderer.current?.dispose();
      filmRenderer.current = null;
    }

    function handleContextLoss(event: Event) {
      event.preventDefault();
      restoreHeroScroll(sectionRef.current, frameRef.current);
      release();
      setFilmStatus("unavailable");
    }

    function handleContextRestored() {
      setContextRevision(revision => revision + 1);
    }

    canvas.addEventListener("webglcontextlost", handleContextLoss);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);
    void import("@/lib/hero-film-renderer").then(async ({ createHeroFilm }) => {
      const renderer = await createHeroFilm(canvas, controller.signal);
      if (controller.signal.aborted) {
        renderer.dispose();
        return;
      }
      filmRenderer.current = renderer;
      setFilmStatus("ready");
    }).catch(() => {
      if (!controller.signal.aborted) setFilmStatus("unavailable");
    });

    return () => {
      canvas.removeEventListener("webglcontextlost", handleContextLoss);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      release();
    };
  }, [contextRevision, filmRequested, reduced]);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const renderer = filmRenderer.current;
    if (!scrollFilm || !pageVisible || !renderer || !section || !frame) return;

    let start = 0;
    let travel = 1;
    let end = 0;

    const onScroll = () => {
      const y = window.scrollY;
      renderer.seek((y - start) / travel, y >= end);
    };

    const measure = () => {
      const height = section.offsetHeight;
      start = section.getBoundingClientRect().top + window.scrollY;
      travel = Math.max(1, height - frame.offsetHeight);
      end = start + height;
      renderer.seek((window.scrollY - start) / travel, true);
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(section);
    resizeObserver.observe(frame);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      resizeObserver.disconnect();
      renderer.pause();
    };
  }, [scrollFilm, pageVisible]);

  function toggleMedia() {
    if (showFilm) restoreHeroScroll(sectionRef.current, frameRef.current);
    else setFilmRequested(true);
    setShowFilm(!showFilm);
  }

  return (
    <section
      ref={sectionRef}
      id="studio-hero"
      className="studio-hero"
      aria-labelledby="studio-hero-title"
      data-film-scroll={scrollFilm ? "true" : undefined}
    >
      <div ref={frameRef} className="studio-hero__frame">
        <div ref={mediaRef} id="studio-hero-media" className="studio-hero__media" aria-hidden="true">
          {slides.map((slide, index) => {
            const state = index === frames.current ? "current" : index === frames.previous ? "previous" : "hidden";
            const preload = rotate && index === next;
            const firstImage = index === 0 && !firstReady;

            return (
              <div key={slide} className="studio-hero__slide" data-slide={slide} data-state={state} data-zoom={firstReady && state !== "hidden"}>
                {(state !== "hidden" || preload) && (
                  <img
                    {...imageSources(slide)}
                    ref={firstImage ? firstImageRef : preload ? nextImageRef : undefined}
                    alt=""
                    draggable={false}
                    decoding="async"
                    fetchPriority={firstImage ? "high" : preload ? "low" : "auto"}
                    onLoad={firstImage ? () => setFirstReady(true) : undefined}
                    onError={firstImage ? () => setFirstReady(true) : undefined}
                  />
                )}
              </div>
            );
          })}

          <div className="studio-hero__film" data-visible={showFilm && (usePoster ? posterReady : filmStatus === "ready")}>
            {filmRequested && !reduced && (
              <canvas ref={canvasRef} />
            )}
            {filmRequested && usePoster && (
              <img
                src={filmImageSource("entrance")}
                srcSet={`${filmImageSource("entrance", true)} 960w, ${filmImageSource("entrance")} 1672w`}
                sizes={imageSizes}
                alt=""
                draggable={false}
                decoding="async"
                onLoad={() => setPosterReady(true)}
              />
            )}
          </div>
        </div>

        <button
          type="button"
          className="studio-hero__media-toggle"
          aria-controls="studio-hero-media"
          onClick={toggleMedia}
        >
          {showFilm ? <Images size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          {showFilm ? "Slides" : "Film"}
        </button>
        <span className="studio-hero__film-status" role="status">
          {showFilm && !reduced && filmStatus === "loading" && <span className="sr-only">Loading film</span>}
          {scrollFilm && <span className="sr-only">Scroll down to move through the film, or up to reverse it.</span>}
          {showFilm && !reduced && filmStatus === "unavailable" && <span>Film unavailable · Showing still image</span>}
        </span>
        {children}
      </div>
    </section>
  );
}
