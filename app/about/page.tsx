/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { getLocale } from "@/lib/locale";
import AboutEn from "./content-en";
import AboutId from "./content-id";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return locale === "id"
    ? {
        title: "Tentang Kami — Lume",
        description:
          "Pelajari tentang Lume, aplikasi all-in-one untuk penataan gaya dan lemari pakaian pribadi Anda.",
      }
    : {
        title: "About Us — Lume",
        description:
          "Learn about Lume, your all-in-one personal wardrobe and occasion styling app.",
      };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const isId = locale === "id";

  return (
    <>
      <header className="page-header" aria-labelledby="about-page-title">
        <div className="container page-header-inner">
          <div className="page-header-label">
            {isId ? "Tentang Kami" : "About Us"}
          </div>
          {isId ? (
            <>
              <h1 id="about-page-title">
                Styled to
                <br />
                <span className="accent">Make You Shine</span>
              </h1>
              <p>
                Lume menganalisis skin tone, proporsi tubuh, dan mood yang kamu
                inginkan untuk merekomendasikan outfit yang paling pas buat
                kamu. Bangun digital wardrobe-mu dan temukan look yang tepat
                untuk setiap occasion dengan mudah.
              </p>
            </>
          ) : (
            <>
              <h1 id="about-page-title">
                Styled to
                <br />
                <span className="accent">Make You Shine</span>
              </h1>
              <p>
                Lume analyzes your skin tone, body proportions, and desired mood
                to recommend outfits tailored to you. Build your digital
                wardrobe and effortlessly find the right look for any occasion.
              </p>
            </>
          )}
        </div>
      </header>

      <section className="about-section" aria-label="About Lume">
        <div className="container">
          <div className="about-grid">
            <aside className="about-sticky" aria-hidden="true">
              <img
                src="/assets/screenshots/Curated looks, just for you.jpg"
                alt="Lume app preview"
                className="about-preview-phone"
                width={402}
                height={874}
              />

              <div className="about-app-badge">
                <img
                  src="/assets/icons/app icon-iOS-Default-1024@1x.png"
                  alt="Lume"
                  width={48}
                  height={48}
                  className="about-badge-icon"
                />
                <div className="app-name">Lume</div>
                <div className="app-sub">
                  {isId
                    ? "Personal Wardrobe & Styling App"
                    : "Personal Wardrobe & Styling App"}
                </div>
              </div>
            </aside>

            <div className="about-content">
              {isId ? <AboutId /> : <AboutEn />}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
