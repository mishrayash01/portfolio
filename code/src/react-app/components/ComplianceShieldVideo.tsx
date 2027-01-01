import MediaClipPlayer from "@/react-app/components/MediaClipPlayer";
import complianceShieldVideo from "@/assets/compliance-shield-demo.mp4";
import complianceShieldPoster from "@/assets/compliance-shield-poster.jpg";

interface ComplianceShieldVideoProps {
  compact?: boolean;
  autoPlay?: boolean;
  className?: string;
}

export default function ComplianceShieldVideo({
  compact = false,
  autoPlay = true,
  className = "",
}: ComplianceShieldVideoProps) {
  return (
    <MediaClipPlayer
      mp4Src={complianceShieldVideo}
      poster={complianceShieldPoster}
      ariaLabel="Compliance Shield product walkthrough clip demonstrating Purchase Register vs. GSTR-2B reconciliation, mismatch flagging, ITC protection, and WhatsApp vendor nudges"
      caption="Product walkthrough: Upload & Sync → Mismatch Detection → ITC Resolution & WhatsApp Nudge"
      durationLabel="0:21 · 16:9 HD"
      fallbackHref="https://complianceshield.cloud.run"
      fallbackText="complianceshield.cloud.run"
      compact={compact}
      autoPlay={autoPlay}
      showNativeControls={!compact}
      className={className}
    />
  );
}
