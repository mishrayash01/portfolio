import MediaClipPlayer from "@/react-app/components/MediaClipPlayer";
import squadXVideo from "@/assets/squadx-demo.mp4";
import squadXPoster from "@/assets/squadx-poster.jpg";

interface SquadXVideoProps {
  compact?: boolean;
  autoPlay?: boolean;
  className?: string;
}

export default function SquadXVideo({
  compact = false,
  autoPlay = true,
  className = "",
}: SquadXVideoProps) {
  return (
    <MediaClipPlayer
      mp4Src={squadXVideo}
      poster={squadXPoster}
      ariaLabel="Squad X launch demo clip showcasing the host-only draw wheel, synchronized 1-2-3 countdown bidding, and three-role live auction floor"
      caption="Launch demo: Host Draw Wheel → 1–2–3 Countdown Bidding → Three-Role Live Floor"
      durationLabel="0:21 · 16:9 HD"
      fallbackHref="https://squadx-alpha.vercel.app"
      fallbackText="squadx-alpha.vercel.app"
      compact={compact}
      autoPlay={autoPlay}
      showNativeControls={!compact}
      className={className}
    />
  );
}
