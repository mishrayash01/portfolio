import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

export interface MediaClipPlayerProps {
  mp4Src: string;
  webmSrc?: string;
  poster: string;
  ariaLabel: string;
  caption?: string;
  durationLabel?: string;
  fallbackHref: string;
  fallbackText: string;
  /** Compact mode for project cards */
  compact?: boolean;
  /** Attempt muted autoplay when visible in viewport */
  autoPlay?: boolean;
  /** Keep native browser scrub controls visible in full mode */
  showNativeControls?: boolean;
  className?: string;
}

/**
 * Lightweight, zero-CLS (`aspect-video`) video clip player.
 * Uses IntersectionObserver to lazy-attach video sources only when near the
 * viewport, supports MP4/WebM sources, respects prefers-reduced-motion, and
 * provides accessible Play/Pause + Mute toggles.
 */
export default function MediaClipPlayer({
  mp4Src,
  webmSrc,
  poster,
  ariaLabel,
  caption,
  durationLabel,
  fallbackHref,
  fallbackText,
  compact = false,
  autoPlay = true,
  showNativeControls = false,
  className = "",
}: MediaClipPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [inView, setInView] = useState(false);
  const [hasActivated, setHasActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [muted, setMuted] = useState(true);

  // Lazy-observe container to avoid loading offscreen video bytes on initial load
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      setHasActivated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const visible = entry.isIntersecting;
        setInView(visible);
        if (visible) {
          setHasActivated(true);
        }
      },
      { rootMargin: "200px 0px", threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Autoplay muted when visible (unless reduced motion or manually paused)
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasActivated) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.defaultMuted = true;
    video.muted = muted;

    if (inView && autoPlay && !userPaused && !prefersReducedMotion) {
      video.play().catch(() => {});
    } else if (!inView && !video.paused) {
      video.pause();
    }
  }, [inView, hasActivated, autoPlay, userPaused, muted]);

  // Pause on hidden tab for battery / CPU politeness
  useEffect(() => {
    const onVisibility = () => {
      const video = videoRef.current;
      if (!video) return;
      if (document.visibilityState === "hidden") {
        video.pause();
      } else if (inView && autoPlay && !userPaused) {
        video.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [inView, autoPlay, userPaused]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!hasActivated) {
      setHasActivated(true);
      setUserPaused(false);
      return;
    }
    if (!video) return;

    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
      if (!nextMuted && video.paused) {
        setUserPaused(false);
        video.play().catch(() => {});
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-[#05080f] ${className}`}
    >
      {/* Strict aspect-video container prevents CLS before media loads */}
      <div className="relative aspect-video w-full bg-[#05080f]">
        {/* Poster image stays visible underneath until playback begins; lazy decoded */}
        {!hasActivated && (
          <img
            src={poster}
            alt={ariaLabel}
            loading="lazy"
            decoding="async"
            width={1280}
            height={720}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {hasActivated && (
          <video
            ref={videoRef}
            poster={poster}
            autoPlay={autoPlay && !userPaused}
            loop
            muted={muted}
            playsInline
            controls={showNativeControls}
            preload="metadata"
            aria-label={ariaLabel}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="absolute inset-0 w-full h-full object-cover"
          >
            {webmSrc && <source src={webmSrc} type="video/webm" />}
            <source src={mp4Src} type="video/mp4" />
            <p className="p-6 text-sm text-[#a1a1aa]">
              Your browser cannot play this clip. Visit{" "}
              <a href={fallbackHref} className="text-[#e5a93b] underline">
                {fallbackText}
              </a>{" "}
              directly.
            </p>
          </video>
        )}

        {/* Lightweight top-right overlay controls (Play/Pause + optional Mute) */}
        <div
          className={`absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5 ${
            showNativeControls ? "opacity-95" : ""
          }`}
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause demo clip" : "Play demo clip"}
            aria-pressed={isPlaying}
            className="inline-flex items-center gap-1.5 min-h-[30px] px-2.5 py-1 rounded-md border border-white/15 bg-[#070a0f]/80 backdrop-blur-sm text-[11px] font-medium text-[#f4f3ee] hover:border-[#e5a93b] hover:text-[#e5a93b] transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause size={12} aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play size={12} aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>

          {!compact && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute demo clip" : "Mute demo clip"}
              className="inline-flex items-center gap-1.5 min-h-[30px] px-2.5 py-1 rounded-md border border-white/15 bg-[#070a0f]/80 backdrop-blur-sm text-[11px] font-medium text-[#f4f3ee] hover:border-[#e5a93b] hover:text-[#e5a93b] transition-colors"
            >
              {muted ? (
                <>
                  <VolumeX size={12} aria-hidden="true" />
                  <span className="hidden sm:inline">Sound off</span>
                </>
              ) : (
                <>
                  <Volume2 size={12} aria-hidden="true" />
                  <span className="hidden sm:inline">Sound on</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {!compact && (caption || durationLabel) && (
        <div className="px-4 sm:px-5 py-3 border-t border-white/10 bg-[#0d121b]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#a1a1aa]">
          <span>{caption}</span>
          {durationLabel && (
            <span className="font-mono-index text-[11px] text-[#38bdf8] shrink-0">
              {durationLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
