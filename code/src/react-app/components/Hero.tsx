import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { ArrowRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import heroVideoSrc from "@/assets/hero-video.mp4";
import heroPosterSrc from "@/assets/hero-poster.jpg";

const Hero = () => {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const userMutedRef = useRef(false);
  const userPausedRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    // Enforce DOM attributes directly for iOS Safari, Android Chrome, Firefox, Edge & Brave
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.defaultMuted = true;
    video.muted = true;
    video.volume = 1;

    const ensureMutedPlay = () => {
      if (cancelled || userPausedRef.current) return;
      if (!video.paused) {
        setIsPlaying(true);
        return;
      }
      video.play()
        .then(() => {
          if (!cancelled) setIsPlaying(true);
        })
        .catch(() => {
          if (!cancelled) setIsPlaying(false);
        });
    };

    ensureMutedPlay();

    const onReady = () => ensureMutedPlay();
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") ensureMutedPlay();
    };
    const onPageShow = () => ensureMutedPlay();

    video.addEventListener("loadedmetadata", onReady);
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("canplay", onReady);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pageshow", onPageShow);

    // Enable audio on first genuine user activation (works across iOS Safari, Android Chrome & desktop)
    const unlockAudio = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-video-control='true']")) return;
      if (cancelled || userMutedRef.current) return;

      video.muted = false;
      video.defaultMuted = false;
      video.removeAttribute("muted");
      video.volume = 1;

      if (userPausedRef.current) {
        setIsMuted(false);
        return;
      }

      video.play()
        .then(() => {
          if (!cancelled) {
            setIsMuted(false);
            setIsPlaying(true);
          }
        })
        .catch(() => {
          video.muted = true;
          video.defaultMuted = true;
          ensureMutedPlay();
        });
    };

    window.addEventListener("click", unlockAudio, { once: true });
    window.addEventListener("touchend", unlockAudio, { once: true });
    window.addEventListener("keydown", unlockAudio, { once: true });

    return () => {
      cancelled = true;
      video.removeEventListener("loadedmetadata", onReady);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplay", onReady);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("touchend", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    userMutedRef.current = nextMuted;
    video.muted = nextMuted;
    video.defaultMuted = nextMuted;
    if (nextMuted) {
      video.setAttribute("muted", "");
    } else {
      video.removeAttribute("muted");
      video.volume = 1;
    }
    setIsMuted(nextMuted);

    if (!nextMuted && video.paused) {
      userPausedRef.current = false;
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      aria-label="Introduction"
      className="relative isolate w-full min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#09090b]"
    >
      {/* Dedicated GPU layer with explicit z-0 so mobile Safari/Chrome never paint video behind parent background */}
      <video
        ref={videoRef}
        src={heroVideoSrc}
        poster={heroPosterSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        controls={false}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-label="Yash Mishra introduction video"
        className="absolute inset-0 z-0 w-full h-full object-cover object-center opacity-95 transform-gpu"
      />

      {/* Explicit z-[1] scrims; horizontal scrim applied on desktop only so narrow mobile viewports stay bright */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#09090b] via-[#09090b]/25 to-[#09090b]/25 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 z-[1] bg-gradient-to-r from-[#09090b]/70 via-[#09090b]/15 to-transparent pointer-events-none"
      />

      {/* Foreground hero content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-10 pt-32 pb-12 md:pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 border-b border-white/15 pb-10 md:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <h1 className="font-display font-semibold tracking-[-0.03em] text-[#f4f3ee] leading-[1.02] text-[clamp(2.75rem,6.5vw,5.25rem)]">
              Yash Mishra
            </h1>

            <p className="mt-5 text-base md:text-lg leading-[1.65] text-[#d4d4d8] max-w-[54ch]">
              Building 0-to-1 software products across hyperlocal retail, AI workflows, and modern web engineering — grounded in real user discovery.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#09090b] bg-[#f4f3ee] hover:bg-[#e5a93b] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>View Selected Work</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>

              <Link
                to="/experience"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#f4f3ee] hover:text-[#e5a93b] transition-colors duration-150 border-b border-white/30 hover:border-[#e5a93b] whitespace-nowrap shrink-0"
              >
                <span>Read the Journey</span>
              </Link>
            </div>
          </motion.div>

          {/* Clean audio and playback controls */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3 shrink-0"
          >
            <button
              type="button"
              data-video-control="true"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute intro video" : "Mute intro video"}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-xs font-medium tracking-[0.02em] text-[#f4f3ee] bg-[#09090b]/70 hover:bg-[#09090b]/95 border border-white/25 hover:border-white/50 backdrop-blur-sm transition-colors duration-150 whitespace-nowrap"
            >
              {isMuted ? (
                <>
                  <VolumeX size={15} aria-hidden="true" />
                  <span>Tap for audio</span>
                </>
              ) : (
                <>
                  <Volume2 size={15} aria-hidden="true" className="text-[#e5a93b]" />
                  <span>Sound on</span>
                </>
              )}
            </button>

            <button
              type="button"
              data-video-control="true"
              onClick={togglePlayback}
              aria-label={isPlaying ? "Pause intro video" : "Play intro video"}
              className="inline-flex items-center justify-center w-11 h-11 text-[#f4f3ee] bg-[#09090b]/70 hover:bg-[#09090b]/95 border border-white/25 hover:border-white/50 backdrop-blur-sm transition-colors duration-150"
            >
              {isPlaying ? (
                <Pause size={15} aria-hidden="true" />
              ) : (
                <Play size={15} aria-hidden="true" />
              )}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
