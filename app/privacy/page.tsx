import type { Metadata } from "next";
import { getLocale } from "@/lib/locale";
import PrivacyEn from "./content-en";
import PrivacyId from "./content-id";

const toc = {
  en: [
    "1. Information We Collect",
    "2. How We Use Information",
    "3. Photo Library Permissions",
    "4. AI Styling & Processing",
    "5. Google Lens Visual Search",
    "6. Local Data Storage",
    "7. Info We Don't Collect",
    "8. Data Sharing & Security",
    "9. Data Retention",
    "10. Children's Privacy",
    "11. Your Privacy Choices",
    "12. Policy Changes",
    "13. Contact Us",
  ],
  id: [
    "1. Informasi yang Kami Kumpulkan",
    "2. Penggunaan Informasi",
    "3. Izin Galeri Foto",
    "4. Pemrosesan AI & Gaya",
    "5. Pencarian Visual Google Lens",
    "6. Penyimpanan Data Lokal",
    "7. Informasi yang Tidak Dikumpulkan",
    "8. Pembagian & Keamanan Data",
    "9. Penyimpanan Data",
    "10. Privasi Anak",
    "11. Pilihan Privasi",
    "12. Perubahan Kebijakan",
    "13. Hubungi Kami",
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return locale === "id"
    ? {
        title: "Kebijakan Privasi — Lume Style",
        description:
          "Baca kebijakan privasi Lume Style untuk memahami cara kami mengumpulkan, menggunakan, dan melindungi informasi Anda.",
      }
    : {
        title: "Privacy Policy — Lume Style",
        description:
          "Read Lume Style's privacy policy to understand how we collect, use, and protect your information.",
      };
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const isId = locale === "id";

  return (
    <>
      <header className="page-header" aria-labelledby="privacy-page-title">
        <div className="container page-header-inner">
          <div className="page-header-label">
            {isId ? "Kebijakan Privasi" : "Privacy Policy"}
          </div>
          {isId ? (
            <>
              <h1 id="privacy-page-title">
                Kebijakan Privasi
                <br />
                <span className="accent">Lume Style</span>
              </h1>
              <p>
                Cara kami mengumpulkan, menggunakan, dan melindungi informasi
                Anda.
              </p>
            </>
          ) : (
            <>
              <h1 id="privacy-page-title">
                Lume Style
                <br />
                <span className="accent">Privacy Policy</span>
              </h1>
              <p>How we collect, use, and protect your information.</p>
            </>
          )}
        </div>
      </header>

      <section
        className="privacy-section-wrap"
        aria-label="Privacy Policy Content"
      >
        <div className="container">
          <div className="privacy-layout">
            <aside className="privacy-toc" aria-label="Table of contents">
              <h4>{isId ? "Daftar Isi" : "Contents"}</h4>
              <ul>
                {toc[locale].map((label, i) => (
                  <li key={label}>
                    <a href={`#section-${i + 1}`}>{label}</a>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="privacy-content">
              {isId ? <PrivacyId /> : <PrivacyEn />}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
