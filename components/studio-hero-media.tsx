"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { Images, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const slides = ["lobby", "sculpture-garden", "gallery-lounge", "sculpture-lobby"] as const;
const slideInterval = 5000;
const filmSource = process.env.NEXT_PUBLIC_HERO_FILM_URL?.trim();
const filmPoster = "sculpture-lobby";
const imageSizes = "max(100vw, 178svh, 64rem)";

function imageSources(name: (typeof slides)[number]) {
  return {
    src: `/hero/${name}.webp`,
    srcSet: `/hero/${name}-960.webp 960w, /hero/${name}.webp 1672w`,
    sizes: imageSizes,
  };
}

export default function StudioHeroMedia() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const firstImageRef = useRef<HTMLImageElement>(null);
  const nextImageRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(mediaRef, { amount: .15 });
  const reduced = useReducedMotion();
  const [pageVisible, setPageVisible] = useState(true);
  const [firstReady, setFirstReady] = useState(false);
  const [frames, setFrames] = useState<{ current: number; previous: number | null }>({ current: 0, previous: null });
  const [showFilm, setShowFilm] = useState(false);
  const [filmRequested, setFilmRequested] = useState(false);
  const [posterReady, setPosterReady] = useState(false);
  const [filmStarted, setFilmStarted] = useState(false);
  const [filmFailed, setFilmFailed] = useState(false);
  const next = (frames.current + 1) % slides.length;
  const rotate = !showFilm && !reduced && pageVisible && inView && firstReady;
  const usePoster = !filmSource || filmFailed;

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
    const video = videoRef.current;
    if (!video || !showFilm || !pageVisible || !inView) {
      video?.pause();
      return;
    }

    let cancelled = false;
    void video.play().catch(() => {
      if (!cancelled) setFilmFailed(true);
    });
    return () => {
      cancelled = true;
      video.pause();
    };
  }, [showFilm, pageVisible, inView, usePoster]);

  function toggleMedia() {
    if (!showFilm) setFilmRequested(true);
    setShowFilm(!showFilm);
  }

  return (
    <>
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

        <div className="studio-hero__film" data-visible={showFilm && (posterReady || filmStarted)}>
          {filmRequested && (
            <img
              {...imageSources(filmPoster)}
              alt=""
              draggable={false}
              decoding="async"
              onLoad={() => setPosterReady(true)}
              onError={() => setPosterReady(true)}
            />
          )}
          {filmRequested && !usePoster && (
            <video
              ref={videoRef}
              src={filmSource}
              preload="none"
              data-started={filmStarted}
              muted
              loop
              playsInline
              onPlaying={() => setFilmStarted(true)}
              onError={() => setFilmFailed(true)}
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
        {showFilm && usePoster && <span>Film unavailable · Showing poster</span>}
      </span>
    </>
  );
}
