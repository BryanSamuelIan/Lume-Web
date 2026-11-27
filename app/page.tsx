/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { getMessages } from "@/lib/locale";
import LookShowcase from "@/components/look-showcase";

export const metadata: Metadata = {
  title: "Lume Style — Styled to Make You Shine",
  description:
    "Lume Style analyzes your skin tone, body proportions, and desired mood to recommend outfits tailored to you. Build your digital wardrobe and effortlessly find the right look for any occasion.",
};

export default async function HomePage() {
  const { t } = await getMessages();

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero" id="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="hero-title" id="hero-title">
              {t.hero.title_1}{" "}
              <span className="accent">{t.hero.title_accent}</span>
            </h1>

            <p className="hero-subtitle">{t.hero.subtitle}</p>

            <div className="hero-actions">
              <a
                href="https://apps.apple.com/id/app/lume-style/id6826263172"
                target="_blank"
                rel="noopener noreferrer"
                className="app-store-badge-link"
                id="hero-cta-appstore"
                aria-label={t.hero.cta_primary}
              >
                <img
                  src="/assets/icons/app-store-badge.svg"
                  alt={t.hero.cta_primary}
                  width={162}
                  height={54}
                  className="app-store-badge-img"
                />
              </a>
              <Link
                href="/about"
                className="btn btn-secondary"
                id="hero-cta-about"
              >
                {t.hero.cta_secondary}
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-phones-composition">
              <div className="hero-phone-side side-left">
                <img
                  src="/assets/screenshots/Discover colors that make you glow.jpg"
                  alt="Lume Color Season Analysis"
                  width={402}
                  height={874}
                />
              </div>

              <div className="hero-phone-center">
                <img
                  src="/assets/screenshots/Curated looks, just for you.jpg"
                  alt="Lume Curated Looks"
                  width={603}
                  height={1311}
                />
              </div>

              <div className="hero-phone-side side-right">
                <img
                  src="/assets/screenshots/Dress for your unique shape.jpg"
                  alt="Lume Body Shape Analysis"
                  width={402}
                  height={874}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SEE LUME IN ACTION (APP SHOWCASE) ── */}
      <section
        className="section showcase-section"
        id="showcase"
        aria-labelledby="showcase-title"
      >
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-label">{t.showcase.label}</span>
            <h2 className="section-title" id="showcase-title">
              {t.showcase.title}{" "}
              <span className="text-accent">{t.showcase.title_accent}</span>
            </h2>
            <p className="section-desc">{t.showcase.desc}</p>
          </div>

          <LookShowcase data={t.showcase} />
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section
        className="section features-section"
        id="features"
        aria-labelledby="features-title"
      >
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-label">{t.features.label}</span>
            <h2 className="section-title" id="features-title">
              {t.features.title}
              <br />
              <span className="text-accent">{t.features.title_accent}</span>
            </h2>
            <p className="section-desc">{t.features.desc}</p>
          </div>

          <div className="features-grid stagger-children">
            {t.features.cards.map((card) => (
              <article
                className="feature-card animate-on-scroll"
                key={card.title}
              >
                <div className="feature-icon" aria-hidden="true">
                  {card.icon}
                </div>
                <h3 className="feature-title">{card.title}</h3>
                <p className="feature-desc">{card.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA / DOWNLOAD ── */}
      <section
        className="cta-section"
        id="download"
        aria-labelledby="cta-title"
      >
        <div className="container cta-inner-wrap">
          <div className="cta-text-col animate-on-scroll">
            <span className="section-label cta-label">{t.cta.label}</span>
            <h2 className="cta-title" id="cta-title">
              {t.cta.title}
              <br />
              <span className="cta-accent">{t.cta.title_accent}</span>
            </h2>
            <p className="cta-desc">{t.cta.desc}</p>

            <div>
              <a
                href="https://apps.apple.com/id/app/lume-style/id6826263172"
                target="_blank"
                rel="noopener noreferrer"
                className="app-store-badge-link"
                id="app-store-btn"
                aria-label={t.cta.btn}
              >
                <img
                  src="/assets/icons/app-store-badge.svg"
                  alt={t.cta.btn}
                  width={180}
                  height={60}
                  className="app-store-badge-img badge-lg"
                />
              </a>
              <p className="cta-tagline">{t.cta.tagline}</p>
            </div>
          </div>

          <div className="cta-visual-col animate-on-scroll" aria-hidden="true">
            <img
              src="/assets/icons/app icon-iOS-Default-1024@1x.png"
              alt=""
              width={180}
              height={180}
              className="cta-app-icon"
            />
          </div>
        </div>
      </section>
    </>
  );
}
