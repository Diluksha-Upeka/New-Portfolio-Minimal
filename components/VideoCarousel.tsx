"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SHOWCASE_VIDEOS } from "@/lib/data";

type FullscreenVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
};

const controlClass =
  "inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/75";

/**
 * Loads nothing until scrolled into view, then plays (muted) while at least
 * half visible and pauses when scrolled away. A video the user paused stays
 * paused. Users who prefer reduced motion get the poster and a play button.
 */
function ShowcaseVideo({
  src,
  poster,
  title,
}: {
  src: string;
  poster?: string;
  title: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Native controls only while fullscreen, where ours aren't visible.
    const onFullscreenChange = () => {
      video.controls = document.fullscreenElement === video;
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () =>
        document.removeEventListener("fullscreenchange", onFullscreenChange);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPausedRef.current) {
          video.play().catch(() => {
            // Autoplay can be blocked (e.g. data saver); the play button remains.
          });
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const enterFullscreen = () => {
    const video = videoRef.current as FullscreenVideo | null;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    } else {
      video.webkitEnterFullscreen?.(); // iOS Safari
    }
  };

  return (
    <div className="group/video relative aspect-video w-full overflow-hidden rounded-xl bg-zen-surface/50">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={title}
        className="h-full w-full cursor-pointer object-cover"
        preload="none"
        loop
        muted
        playsInline
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress(v.currentTime / v.duration);
        }}
      />

      {/* Centered play button while paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${title}`}
          className="absolute left-1/2 top-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white shadow-lg backdrop-blur-md transition-transform duration-300 hover:scale-105"
        >
          <Play size={22} className="translate-x-px" fill="currentColor" />
        </button>
      )}

      {/* Compact controls: always on touch, on hover/focus for pointers */}
      <div className="absolute bottom-3 right-3 flex gap-1.5 transition-opacity duration-300 focus-within:opacity-100 md:opacity-0 md:group-hover/video:opacity-100">
        {isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`Pause ${title}`}
            className={controlClass}
          >
            <Pause size={14} fill="currentColor" />
          </button>
        )}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? `Unmute ${title}` : `Mute ${title}`}
          className={controlClass}
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
        <button
          type="button"
          onClick={enterFullscreen}
          aria-label={`Watch ${title} fullscreen`}
          className={controlClass}
        >
          <Maximize2 size={14} />
        </button>
      </div>

      {/* Thin progress line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 bg-white/15"
      >
        <div
          className="h-full origin-left bg-zen-accent"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </div>
  );
}

export default function VideoCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveIndex = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (atEnd) {
      setActiveIndex(SHOWCASE_VIDEOS.length - 1);
      return;
    }
    const cards = Array.from(el.children) as HTMLElement[];
    let nearest = 0;
    cards.forEach((card, i) => {
      if (
        Math.abs(card.offsetLeft - el.scrollLeft) <
        Math.abs(cards[nearest].offsetLeft - el.scrollLeft)
      ) {
        nearest = i;
      }
    });
    setActiveIndex(nearest);
  }, []);

  const scrollToIndex = (index: number) => {
    const el = carouselRef.current;
    const card = el?.children[index] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={carouselRef}
        onScroll={updateActiveIndex}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SHOWCASE_VIDEOS.map((video) => (
          <figure
            key={video.id}
            className="w-[85%] shrink-0 snap-start rounded-2xl border border-zen-surface bg-zen-paper/60 p-2 sm:w-[440px]"
          >
            <ShowcaseVideo
              src={video.src}
              poster={video.poster}
              title={video.title}
            />
            <figcaption className="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
              <span className="text-sm font-medium text-zen-text">
                {video.title}
              </span>
              {video.link && (
                <a
                  href={video.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${video.linkLabel} for ${video.title}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-zen-subtext transition-colors hover:text-zen-accent"
                >
                  {video.linkLabel} <ArrowUpRight size={13} />
                </a>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Position dots + arrows */}
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {SHOWCASE_VIDEOS.map((video, i) => (
            <button
              key={video.id}
              type="button"
              onClick={() => scrollToIndex(i)}
              aria-label={`Show ${video.title}`}
              aria-current={activeIndex === i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === i
                  ? "w-6 bg-zen-accent"
                  : "w-1.5 bg-zen-surface hover:bg-zen-subtext/50"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollToIndex(Math.max(activeIndex - 1, 0))}
            disabled={activeIndex === 0}
            aria-label="Previous demo"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zen-surface text-zen-subtext transition-colors hover:border-zen-subtext/40 hover:text-zen-text disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() =>
              scrollToIndex(
                Math.min(activeIndex + 1, SHOWCASE_VIDEOS.length - 1)
              )
            }
            disabled={activeIndex === SHOWCASE_VIDEOS.length - 1}
            aria-label="Next demo"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zen-surface text-zen-subtext transition-colors hover:border-zen-subtext/40 hover:text-zen-text disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
