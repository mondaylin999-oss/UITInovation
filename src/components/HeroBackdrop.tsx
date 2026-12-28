"use client";

import { useEffect, useRef } from "react";
import { Starfield } from "@/components/Starfield";

export function HeroBackdrop() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (media.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => {
        // Autoplay can be blocked. The poster image remains visible.
      });
    };

    syncPlayback();
    media.addEventListener("change", syncPlayback);
    return () => media.removeEventListener("change", syncPlayback);
  }, []);

  return (
    <div className="hero-backdrop" aria-hidden="true">
      <video
        ref={videoRef}
        className="hero-video"
        poster="/images/hero/earth-night.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src="/media/earth-night.mp4" type="video/mp4" />
      </video>
      <div className="hero-scrim" />
      <Starfield />
    </div>
  );
}
