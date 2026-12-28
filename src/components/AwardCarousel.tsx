"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Trophy } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";
import { getAwardProjects } from "@/data/projects";

const awards = getAwardProjects();

export function AwardCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = awards[index];

  useEffect(() => {
    if (paused || awards.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % awards.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  if (!current) return null;

  function move(step: number) {
    setPaused(true);
    setIndex((value) => (value + step + awards.length) % awards.length);
  }

  return (
    <section className="section award-carousel-section" aria-labelledby="award-carousel-title">
      <div className="container">
        <div className="section-head">
          <h2 className="heading-2" id="award-carousel-title">
            Award-winning entries
          </h2>
          <p className="body-7">Browse the Yangon awards confirmed in public sources, then open the project page.</p>
        </div>

        <div
          className="award-carousel glass-card"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              move(1);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              move(-1);
            }
          }}
        >
          <div className="award-carousel-media">
            <Image
              src={current.coverImage}
              alt={`Live screenshot of ${current.title}`}
              width={1440}
              height={900}
            />
          </div>
          <div className="award-carousel-copy">
            <p className="caption-1">
              <Trophy size={16} weight="regular" aria-hidden="true" />
              {current.achievement.title}
            </p>
            <h3 className="heading-3">
              <Link className="text-link" href={`/projects/${current.slug}`}>
                {current.title}
              </Link>
            </h3>
            <p className="body-7">{current.achievement.detail}</p>
            <p className="caption-1 text-tertiary">
              {current.teamName ? `Team ${current.teamName} · ` : ""}
              {current.achievement.date}
            </p>
            <div className="award-carousel-controls">
              <button className="icon-button" type="button" aria-label="Previous award" onClick={() => move(-1)}>
                <ArrowLeft size={18} weight="regular" aria-hidden="true" />
              </button>
              <div className="award-carousel-dots" role="tablist" aria-label="Award slides">
                {awards.map((project, slide) => (
                  <button
                    key={project.slug}
                    className={`award-dot${slide === index ? " is-active" : ""}`}
                    type="button"
                    role="tab"
                    aria-selected={slide === index}
                    aria-label={project.title}
                    onClick={() => {
                      setPaused(true);
                      setIndex(slide);
                    }}
                  />
                ))}
              </div>
              <button className="icon-button" type="button" aria-label="Next award" onClick={() => move(1)}>
                <ArrowRight size={18} weight="regular" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
