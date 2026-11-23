"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

type ScreenItem = {
  id: string;
  step: string;
  tab: string;
  headline: string;
  kicker: string;
  image: string;
  summary: string;
  bullets: string[];
};

type ShowcaseProps = {
  data: {
    label: string;
    title: string;
    title_accent: string;
    desc: string;
    screens: ScreenItem[];
  };
};

export default function LookShowcase({ data }: ShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = data.screens.length;
  const current = data.screens[activeIndex] ?? data.screens[0];

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <div className="showcase-wrapper">
      <div
        className="look-switcher"
        role="tablist"
        aria-label="Lume app screens"
      >
        {data.screens.map((scr, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={scr.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`screen-panel-${scr.id}`}
              id={`screen-tab-${scr.id}`}
              className={`look-tab-btn${isSelected ? " active" : ""}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="look-tab-num">{scr.step}</span>
              <span className="look-tab-name">{scr.tab}</span>
            </button>
          );
        })}
      </div>

      <div
        className="showcase-stage"
        id={`screen-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`screen-tab-${current.id}`}
      >
        {/* Left: iPhone Screenshot */}
        <div className="stage-phone-card">
          <div className="iphone-mockup-frame">
            <img
              src={current.image}
              alt={current.headline}
              className="iphone-screenshot-img"
              width={603}
              height={1311}
            />
          </div>

          <div className="stage-carousel-controls">
            <button
              type="button"
              className="stage-nav-btn"
              onClick={goPrev}
              aria-label="Previous screen"
            >
              ←
            </button>
            <div className="stage-dots" aria-hidden="true">
              {data.screens.map((s, idx) => (
                <span
                  key={s.id}
                  className={`stage-dot${idx === activeIndex ? " active" : ""}`}
                />
              ))}
            </div>
            <button
              type="button"
              className="stage-nav-btn"
              onClick={goNext}
              aria-label="Next screen"
            >
              →
            </button>
          </div>
        </div>

        {/* Right: Consumer Feature Description & Thumbnail Strip */}
        <div className="stage-details-col">
          <div className="fits-card screen-detail-card">
            <div className="screen-detail-top">
              <span className="stage-archetype-tag">{current.kicker}</span>
              <h3 className="screen-detail-headline">{current.headline}</h3>
            </div>

            <p className="screen-detail-summary">{current.summary}</p>

            <ul className="screen-detail-bullets">
              {current.bullets.map((b) => (
                <li key={b}>
                  <span className="bullet-check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="garments-box thumb-strip-box">
            <div className="screenshot-thumb-strip">
              {data.screens.map((s, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`screenshot-thumb-btn${
                      isSelected ? " active" : ""
                    }`}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${s.headline}`}
                  >
                    <img
                      src={s.image}
                      alt={s.headline}
                      width={120}
                      height={260}
                      loading="lazy"
                    />
                    <span className="thumb-caption">{s.tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
