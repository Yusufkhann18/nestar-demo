import { useMediaQuery } from "@mui/material";
export default function Tour() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)", {
    defaultMatches: true,
  });
  return (
    <video
      className="tour"
      controls
      muted
      playsInline
      loop
      autoPlay={!reduced}
      preload="metadata"
      aria-label="Nestar property tour"
      poster="/1.jpg"
      src="/tour.mp4"
    />
  );
}
