"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Trophy } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { MediaImage } from "@/components/MediaImage";
import { getAwardProjects } from "@/data/projects";
import { localizeProject } from "@/lib/project-copy";
import { rotateDaily } from "@/lib/rotation";

const defaultAwards = getAwardProjects();

export function AwardCarousel() {
  const { lang, t } = useLanguage();
  const [awards, setAwards] = useState(defaultAwards);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = awards[index] ? localizeProject(awards[index], lang) : null;

  useEffect(() => {
    setAwards(rotateDaily(defaultAwards));
  }, []);

  useEffect(() => {
    if (paused || awards.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % awards.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [awards.length, paused]);

  if (!current) return null;

  function move(step: number) {
    setPaused(true);
    setIndex((value) => (value + step + awards.length) % awards.length);
  }

  return (
    <section className="section award-carousel-section" id="awards" aria-labelledby="award-carousel-title">
      <div className="container">
        <div className="section-bar">
          <h2 className="heading-4" id="award-carousel-title">
            {t("awardsTitle")}
          </h2>
        </div>
        <p className="section-bar-lead body-7">{t("awardsLead")}</p>

        <div
          className="award-carousel"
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
            <MediaImage
              src={current.coverImage}
              alt={t("screenshotOf", { title: current.title })}
              width={1440}
              height={900}
            />
          </div>
          <div className="award-carousel-copy">
            <p className="award-badge caption-1">
              <Trophy size={16} weight="regular" aria-hidden="true" />
              {current.achievement.title}
            </p>
            <h3 className="heading-3">
              <Link className="text-link" href={`/projects/${current.slug}`}>
                {current.title}
              </Link>
            </h3>
            <p className="body-7">{current.achievement.detail}</p>
            <p className="caption-1 text-tertiary">{current.achievement.date}</p>
            <Link className="button button--primary button-md" href={`/projects/${current.slug}`}>
              {t("readMore")}
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
            <div className="award-carousel-controls">
              <button className="icon-button" type="button" aria-label={t("previousAward")} onClick={() => move(-1)}>
                <ArrowLeft size={18} weight="regular" aria-hidden="true" />
              </button>
              <div className="award-carousel-dots" role="tablist" aria-label={t("awardSlides")}>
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
              <button className="icon-button" type="button" aria-label={t("nextAward")} onClick={() => move(1)}>
                <ArrowRight size={18} weight="regular" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
