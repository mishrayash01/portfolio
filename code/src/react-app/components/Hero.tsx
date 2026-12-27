import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { ArrowRight, Pause, Play, Volume2, VolumeX } from "lucide-react";

const Hero = () => {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      aria-label="Introduction"
      className="relative w-full min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#09090b]"
    >
      {/* Full-bleed intro background video */}
      {!videoFailed ? (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#18181b] via-[#09090b] to-[#111113]"
        />
      )}

      {/* Measured contrast scrims so copy stays crisp over every frame */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/45 to-[#09090b]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#09090b]/85 via-[#09090b]/25 to-transparent"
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

          {/* Minimal, emoji-free video controls */}
          {!videoFailed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex items-center gap-3 shrink-0"
            >
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute intro video" : "Mute intro video"}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-xs font-medium tracking-[0.02em] text-[#f4f3ee] bg-[#09090b]/65 hover:bg-[#09090b]/90 border border-white/20 hover:border-white/40 backdrop-blur-sm transition-colors duration-150 whitespace-nowrap"
              >
                {isMuted ? (
                  <>
                    <VolumeX size={15} aria-hidden="true" />
                    <span>Unmute intro</span>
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
                onClick={togglePlayback}
                aria-label={isPlaying ? "Pause intro video" : "Play intro video"}
                className="inline-flex items-center justify-center w-11 h-11 text-[#f4f3ee] bg-[#09090b]/65 hover:bg-[#09090b]/90 border border-white/20 hover:border-white/40 backdrop-blur-sm transition-colors duration-150"
              >
                {isPlaying ? (
                  <Pause size={15} aria-hidden="true" />
                ) : (
                  <Play size={15} aria-hidden="true" />
                )}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
