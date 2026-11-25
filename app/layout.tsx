/* eslint-disable @next/next/no-img-element */
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";
import "./app.css";
import { getMessages } from "@/lib/locale";
import SiteNav from "@/components/site-nav";
import ScrollEffects from "@/components/scroll-effects";

export const metadata: Metadata = {
  title: "Lume Style — Styled to Make You Shine",
  description:
    "Lume Style analyzes your skin tone, body proportions, and desired mood to recommend outfits tailored to you. Build your digital wardrobe and effortlessly find the right look for any occasion.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAF8F5",
};

const themeInit = `(function () {
  try {
    var s = localStorage.getItem('lume-theme');
    var p = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (s === 'dark' || (!s && p)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
}());`;

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { locale, t } = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>

      <body>
        <SiteNav locale={locale} nav={t.nav} />

        <main id="main-content">{children}</main>

        <footer className="footer" id="footer-contact" role="contentinfo">
          <div className="container">
            <div className="footer-inner">
              <div className="footer-brand">
                <Link href="/" className="footer-brand-link">
                  <img
                    src="/assets/icons/app icon-iOS-Default-1024@1x.png"
                    alt="Lume Style"
                    width={42}
                    height={42}
                    className="footer-logo"
                  />
                  <span className="footer-brand-title">Lume Style</span>
                </Link>
                <p className="footer-tagline">{t.footer.tagline}</p>
              </div>

              <div className="footer-col">
                <h4>{t.footer.pages_title}</h4>
                <ul>
                  <li>
                    <Link href="/">{t.nav.home}</Link>
                  </li>
                  <li>
                    <Link href="/about">{t.nav.about}</Link>
                  </li>
                  <li>
                    <Link href="/privacy">{t.nav.privacy}</Link>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <h4>{t.footer.contact_title}</h4>
                <ul>
                  <li>
                    <a href={`mailto:${t.footer.contact_email}`}>
                      {t.footer.contact_email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer-bottom">
              <p className="footer-copy">{t.footer.copyright}</p>

              <img
                src="/assets/icons/app icon-iOS-Default-1024@1x.png"
                alt="Lume Style"
                width={28}
                height={28}
                className="footer-sq-logo"
              />
            </div>
          </div>
        </footer>

        <ScrollEffects />
        <Analytics />
      </body>
    </html>
  );
}
