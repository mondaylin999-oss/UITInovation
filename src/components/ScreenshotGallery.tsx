"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react/dist/ssr";
import type { Screenshot } from "@/data/projects";

type ScreenshotGalleryProps = {
  screenshots: Screenshot[];
  projectTitle: string;
};

export function ScreenshotGallery({ screenshots, projectTitle }: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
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
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("image-viewer-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, screenshots.length]);

  if (screenshots.length === 0) {
    return <p className="body-7">No live screenshots are available for this project yet.</p>;
  }

  const viewer =
    active && mounted
      ? createPortal(
          <div className="image-viewer" role="dialog" aria-modal="true" aria-labelledby={titleId}>
            <div className="image-viewer-bar">
              <p className="title-3" id={titleId}>
                {projectTitle} screenshot {(activeIndex ?? 0) + 1} of {screenshots.length}
              </p>
              <button ref={closeRef} className="icon-button" type="button" onClick={() => setActiveIndex(null)}>
                <X size={22} weight="regular" aria-hidden="true" />
                <span className="sr-only">Close image viewer</span>
              </button>
            </div>
            <div className="image-viewer-stage">
              <Image src={active.src} alt={active.alt} width={1440} height={900} priority />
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
                Previous
              </button>
              <p className="body-6">{active.caption}</p>
              <button
                className="button button--tertiary button-md"
                type="button"
                onClick={() =>
                  setActiveIndex((current) => (current === null ? current : (current + 1) % screenshots.length))
                }
              >
                Next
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
            <Image src={screenshot.src} alt={screenshot.alt} width={1440} height={900} />
            <span className="screenshot-caption caption-1">{screenshot.caption}</span>
          </button>
        ))}
      </div>
      {viewer}
    </>
  );
}
