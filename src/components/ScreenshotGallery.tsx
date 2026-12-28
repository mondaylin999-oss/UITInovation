"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/LanguageProvider";
import { MediaImage } from "@/components/MediaImage";
import type { Screenshot } from "@/data/projects";

type ScreenshotGalleryProps = {
  screenshots: Screenshot[];
  projectTitle: string;
};

export function ScreenshotGallery({ screenshots, projectTitle }: ScreenshotGalleryProps) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const active = activeIndex === null ? null : screenshots[activeIndex];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("image-viewer-open");
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
        return;
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((current) => (current === null ? current : (current + 1) % screenshots.length));
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null ? current : (current - 1 + screenshots.length) % screenshots.length,
        );
      }
      if (event.key !== "Tab" || !viewerRef.current) return;
      const focusable = [...viewerRef.current.querySelectorAll<HTMLElement>("button")];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("image-viewer-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, screenshots.length]);

  if (screenshots.length === 0) {
    return <p className="body-7">{t("galleryEmpty")}</p>;
  }

  const viewer =
    active && mounted
      ? createPortal(
          <div
            ref={viewerRef}
            className="image-viewer"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <div className="image-viewer-bar">
              <p className="title-3" id={titleId}>
                {t("screenshotCount", {
                  title: projectTitle,
                  current: String((activeIndex ?? 0) + 1),
                  total: String(screenshots.length),
                })}
              </p>
              <button ref={closeRef} className="icon-button" type="button" onClick={() => setActiveIndex(null)}>
                <X size={22} weight="regular" aria-hidden="true" />
                <span className="sr-only">{t("closeViewer")}</span>
              </button>
            </div>
            <div className="image-viewer-stage">
              <MediaImage src={active.src} alt={active.alt} width={1440} height={900} priority />
            </div>
            <div className="image-viewer-footer">
              <button
                className="button button--tertiary button-md"
                type="button"
                onClick={() =>
                  setActiveIndex((current) =>
                    current === null ? current : (current - 1 + screenshots.length) % screenshots.length,
                  )
                }
              >
                <ArrowLeft size={16} weight="regular" aria-hidden="true" />
                {t("previous")}
              </button>
              <p className="body-6">{active.caption}</p>
              <button
                className="button button--tertiary button-md"
                type="button"
                onClick={() =>
                  setActiveIndex((current) => (current === null ? current : (current + 1) % screenshots.length))
                }
              >
                {t("next")}
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </button>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <div className="screenshot-gallery">
        {screenshots.map((screenshot, index) => (
          <button
            key={screenshot.src}
            className="screenshot-thumb"
            type="button"
            onClick={() => setActiveIndex(index)}
          >
            <MediaImage src={screenshot.src} alt={screenshot.alt} width={1440} height={900} />
            <span className="screenshot-caption caption-1">{screenshot.caption}</span>
          </button>
        ))}
      </div>
      {viewer}
    </>
  );
}
