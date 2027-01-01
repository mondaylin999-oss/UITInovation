"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function GroundTrack() {
  const { t } = useLanguage();
  return (
    <figure className="track-panel">
      <div className="track-head">
        <span className="caption-4 mono">{t("groundTrack")}</span>
        <span className="caption-4 mono">{t("yangonMyanmar")}</span>
      </div>
      <svg
        className="track-svg"
        viewBox="0 0 480 360"
        role="img"
        aria-label={t("groundTrackLabel")}
      >
        <circle className="track-limb" cx="240" cy="560" r="330" strokeWidth="1.25" />
        <path className="track-lat" d="M-20 292 Q 240 214 500 292" strokeWidth="1" />
        <path className="track-lat" d="M 50 252 Q 240 188 430 252" strokeWidth="1" />
        <ellipse className="track-orbit" cx="240" cy="176" rx="208" ry="74" transform="rotate(-15 240 176)" strokeWidth="1.25" />
        <path className="track-path" d="M 28 300 C 120 272 150 160 252 128 S 412 100 456 56" />
        <circle className="track-sat" r="5">
          <animateMotion dur="14s" repeatCount="indefinite" path="M 28 300 C 120 272 150 160 252 128 S 412 100 456 56" />
        </circle>
        <g>
          <circle className="track-pin-ring" cx="252" cy="128" r="10" strokeWidth="1.25" />
          <circle className="track-pin-dot" cx="252" cy="128" r="4" />
          <text className="track-label" x="270" y="132">
            {t("yangon")}
          </text>
        </g>
      </svg>
      <figcaption className="track-foot">
        <span className="caption-5 mono">16.84° N, 96.17° E</span>
        <span className="caption-5 mono">{t("nasaSpaceAppsYangon")}</span>
      </figcaption>
    </figure>
  );
}
