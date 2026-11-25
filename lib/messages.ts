export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];

export const LOCALE_COOKIE = "lume_locale";

const en = {
  nav: {
    home: "Home",
    about: "About",
    privacy: "Privacy Policy",
  },

  hero: {
    badge: "Available Now on Apple TestFlight",
    title_1: "Styled to",
    title_accent: "Make You Shine",
    subtitle:
      "Lume Style analyzes your skin tone, body proportions, and desired mood to recommend outfits tailored to you. Build your digital wardrobe and effortlessly find the right look for any occasion.",
    cta_primary: "Join on TestFlight",
    cta_secondary: "About Lume Style",
  },

  showcase: {
    label: "See Lume Style in Action",
    title: "Your Personal Stylist,",
    title_accent: "In Your Pocket",
    desc: "A closer look at how Lume Style helps you discover your best colors, understand your body shape, and get styled for any occasion.",
    screens: [
      {
        id: "curated-looks",
        step: "01",
        tab: "Curated Looks",
        headline: "Curated looks, just for you",
        kicker: "Personalized Outfit Recommendations",
        image: "/assets/screenshots/Curated looks, just for you.jpg",
        summary:
          "Browse personalized outfit recommendations visualized on your avatar for any event. Every look breaks down the individual clothing pieces, fabrics, and color shades so you can see exactly how the outfit comes together.",
        bullets: [
          "Swipe through 5 tailored outfit looks per occasion",
          "View individual clothing pieces, materials, and color swatches",
          "Regenerate looks anytime to explore fresh outfit combinations",
        ],
      },
      {
        id: "discover-colors",
        step: "02",
        tab: "Color Season",
        headline: "Discover colors that make you glow",
        kicker: "Personal Color Analysis",
        image: "/assets/screenshots/Discover colors that make you glow.jpg",
        summary:
          "Find out which colors naturally complement your skin tone and features. Lume Style builds your personal color season profile along with a custom color wheel and your most flattering color palette.",
        bullets: [
          "Identifies your personal color season from 12 seasonal palettes",
          "Explains your undertone and contrast in clear, simple language",
          "Highlights the exact colors and neutrals that suit you best",
        ],
      },
      {
        id: "unique-shape",
        step: "03",
        tab: "Body Shape",
        headline: "Dress for your unique shape",
        kicker: "Body Shape & Proportion Profile",
        image: "/assets/screenshots/Dress for your unique shape.jpg",
        summary:
          "Understand your natural proportions with guided front and side body analysis. Lume Style maps your bust, waist, hip, and torso balance to recommend cuts and silhouettes that flatter your frame.",
        bullets: [
          "Visual skeleton and proportion lines for bust, waist, and hips",
          "Clear body shape and torso proportion classification",
          "Editable measurements you can adjust anytime in your profile",
        ],
      },
      {
        id: "any-occasion",
        step: "04",
        tab: "Any Occasion",
        headline: "Get styled for any occasion",
        kicker: "Occasion, Mood & Dresscode",
        image: "/assets/screenshots/Get styled for any occasion.jpg",
        summary:
          "Whether it's a birthday party, a casual brunch, or a formal dinner, simply enter your occasion details, choose the impression you want to make, and attach optional inspiration photos.",
        bullets: [
          "Set your occasion title, date, and optional dresscode",
          "Choose up to 3 mood styles such as Calm, Competent, or Elegant",
          "Attach up to 3 reference photos to inspire your recommendations",
        ],
      },
      {
        id: "styling-rules",
        step: "05",
        tab: "Styling Rules",
        headline: "Master the styling rules behind every look",
        kicker: "Why Every Piece Works for You",
        image: "/assets/screenshots/Master the styling rules behind every look.jpg",
        summary:
          "Lume Style doesn't just show you an outfit—it explains why each piece suits your body type, color season, and torso balance so you can dress with confidence every day.",
        bullets: [
          "Detailed breakdown across Body Type, Color Analysis, and Torso",
          "Item-by-item explanation for every top, bottom, dress, or outer layer",
          "Learn practical styling principles tailored to your proportions",
        ],
      },
      {
        id: "buy-instantly",
        step: "06",
        tab: "Shop the Look",
        headline: "Buy the look instantly",
        kicker: "Visual Shopping Search",
        image: "/assets/screenshots/Buy the look instantly.jpg",
        summary:
          "Found a piece you love in one of your recommended looks? Tap any item to search for visually similar clothes across online stores or save the garment image to your photos.",
        bullets: [
          "One-tap visual search for individual pieces from your outfit",
          "Discover similar tops, skirts, trousers, and dresses online",
          "Save cropped garment images directly to your photo library",
        ],
      },
      {
        id: "favorite-looks",
        step: "07",
        tab: "Saved Library",
        headline: "Keep your favorite looks handy",
        kicker: "Your Personal Lookbook",
        image: "/assets/screenshots/Keep your favorite looks handy.jpg",
        summary:
          "Bookmark the outfits you love to build your own personal style library. Revisit your saved looks anytime or use them as inspiration for upcoming events.",
        bullets: [
          "Organize all your favorite bookmarked outfits in one place",
          "Quickly check fabric materials and color shades at a glance",
          "Reuse your saved looks as references for future occasions",
        ],
      },
    ],
  },

  features: {
    label: "What We Offer",
    title: "Everything You Need to",
    title_accent: "Find Your Signature Style",
    desc: "From personal color analysis to occasion outfit planning, Lume Style brings all the tools you need into one thoughtfully designed app.",
    cards: [
      {
        icon: "🎨",
        title: "Color Analysis",
        desc: "Discover the colors that make you glow with a personalized 12-season color palette tailored to your skin tone.",
      },
      {
        icon: "📐",
        title: "Body Proportions",
        desc: "Understand your unique body shape and torso balance to find cuts, necklines, and silhouettes that flatter you best.",
      },
      {
        icon: "📅",
        title: "Occasion Planner",
        desc: "Plan outfits for upcoming events by combining your dresscode, desired mood, and personal inspiration photos.",
      },
      {
        icon: "👗",
        title: "Curated Looks",
        desc: "Explore 5 tailored outfit recommendations for every occasion, visualized directly on your personal avatar stage.",
      },
      {
        icon: "💡",
        title: "Styling Insights",
        desc: "Learn the styling rules behind every recommendation with clear explanations for why each garment fits your profile.",
      },
      {
        icon: "🛍️",
        title: "Shop & Bookmark",
        desc: "Search for similar clothing items online with visual search and bookmark your favorite looks in your Library.",
      },
    ],
  },

  cta: {
    label: "Try the Beta",
    title: "Ready to Discover",
    title_accent: "Your Best Style?",
    desc: "Start finding colors and outfits that truly fit you. Join the Lume Style iOS beta today on Apple TestFlight.",
    btn: "Join on Apple TestFlight",
    tagline: "Free iOS Public Beta via TestFlight",
  },

  footer: {
    tagline: "Styled to make you shine.",
    pages_title: "Pages",
    contact_title: "Contact",
    contact_email: "bryansamuelangka@gmail.com",
    copyright: "© 2026 Lume Style Developers. All rights reserved.",
  },
};

const id: typeof en = {
  nav: {
    home: "Beranda",
    about: "Tentang",
    privacy: "Kebijakan Privasi",
  },

  hero: {
    badge: "Tersedia di Apple TestFlight",
    title_1: "Styled to",
    title_accent: "Make You Shine",
    subtitle:
      "Lume Style menganalisis skin tone, proporsi tubuh, dan mood yang kamu inginkan untuk merekomendasikan outfit yang paling pas buat kamu. Bangun digital wardrobe-mu dan temukan look yang tepat untuk setiap occasion dengan mudah.",
    cta_primary: "Coba di TestFlight",
    cta_secondary: "Tentang Lume Style",
  },

  showcase: {
    label: "Lihat Lume Style Beraksi",
    title: "Personal Stylist-mu,",
    title_accent: "Langsung di Genggaman",
    desc: "Lihat bagaimana Lume Style membantumu menemukan warna terbaik, memahami body shape, dan mendapatkan rekomendasi outfit untuk berbagai occasion.",
    screens: [
      {
        id: "curated-looks",
        step: "01",
        tab: "Curated Looks",
        headline: "Curated looks, just for you",
        kicker: "Rekomendasi Outfit Personal",
        image: "/assets/screenshots/Curated looks, just for you.jpg",
        summary:
          "Eksplor rekomendasi outfit yang divisualisasikan langsung pada avatarmu untuk berbagai acara. Setiap look menampilkan detail item pakaian, bahan kain, dan pilihan warna secara lengkap.",
        bullets: [
          "Swipe 5 pilihan outfit look yang dikurasi untuk setiap occasion",
          "Lihat detail setiap item pakaian, material bahan, dan color swatch",
          "Regenerate look kapan saja untuk eksplor kombinasi outfit baru",
        ],
      },
      {
        id: "discover-colors",
        step: "02",
        tab: "Color Season",
        headline: "Discover colors that make you glow",
        kicker: "Personal Color Analysis",
        image: "/assets/screenshots/Discover colors that make you glow.jpg",
        summary:
          "Cari tahu warna apa saja yang bikin kulit dan wajahmu tampak lebih cerah. Lume Style menentukan profil color season-mu lengkap dengan color wheel dan palet warna yang paling cocok.",
        bullets: [
          "Menentukan personal color season dari 12 pilihan palet musim",
          "Penjelasan undertone dan kontras wajah yang simpel dan mudah dipahami",
          "Rekomendasi warna utama dan warna netral yang paling pas buat kamu",
        ],
      },
      {
        id: "unique-shape",
        step: "03",
        tab: "Body Shape",
        headline: "Dress for your unique shape",
        kicker: "Profil Body Shape & Proporsi",
        image: "/assets/screenshots/Dress for your unique shape.jpg",
        summary:
          "Kenali proporsi tubuhmu lewat analisis tampak depan dan samping yang praktis. Lume Style memetakan proporsi bust, waist, hips, dan torso untuk merekomendasikan potongan pakaian yang pas di badan.",
        bullets: [
          "Visualisasi garis proporsi untuk bust, waist, dan hips",
          "Klasifikasi body shape dan keseimbangan torso yang jelas",
          "Ukuran tubuh fleksibel dan bisa disesuaikan kapan saja di profilmu",
        ],
      },
      {
        id: "any-occasion",
        step: "04",
        tab: "Any Occasion",
        headline: "Get styled for any occasion",
        kicker: "Occasion, Mood & Dresscode",
        image: "/assets/screenshots/Get styled for any occasion.jpg",
        summary:
          "Mulai dari pesta ulang tahun, hangout santai, sampai formal dinner—cukup masukkan detail acaramu, pilih mood atau kesan yang ingin ditampilkan, dan tambahkan foto referensi.",
        bullets: [
          "Atur nama acara, tanggal, dan dresscode opsional",
          "Pilih hingga 3 style mood seperti Calm, Competent, atau Elegant",
          "Tambahkan hingga 3 foto referensi sebagai inspirasi outfit-mu",
        ],
      },
      {
        id: "styling-rules",
        step: "05",
        tab: "Styling Rules",
        headline: "Master the styling rules behind every look",
        kicker: "Kenapa Outfit Ini Cocok Buat Kamu",
        image: "/assets/screenshots/Master the styling rules behind every look.jpg",
        summary:
          "Lume Style bukan cuma memberikan rekomendasi gambar outfit—tapi juga menjelaskan kenapa setiap item cocok dengan body type, color season, dan proporsi torso-mu.",
        bullets: [
          "Penjelasan lengkap berdasarkan Body Type, Color Analysis, dan Torso",
          "Alasan pemilihan untuk setiap top, bottom, dress, maupun outer",
          "Pelajari tips styling praktis yang sesuai dengan siluet tubuhmu",
        ],
      },
      {
        id: "buy-instantly",
        step: "06",
        tab: "Shop the Look",
        headline: "Buy the look instantly",
        kicker: "Visual Shopping Search",
        image: "/assets/screenshots/Buy the look instantly.jpg",
        summary:
          "Suka dengan salah satu item di rekomendasi outfit-mu? Tap item tersebut untuk mencari pakaian serupa di berbagai online store atau simpan gambarnya ke galeri foto.",
        bullets: [
          "Visual search satu tap untuk setiap item pakaian di outfit-mu",
          "Temukan atasan, rok, celana, dan dress serupa secara online",
          "Simpan potongan gambar pakaian langsung ke galeri fotomu",
        ],
      },
      {
        id: "favorite-looks",
        step: "07",
        tab: "Saved Library",
        headline: "Keep your favorite looks handy",
        kicker: "Personal Lookbook-mu",
        image: "/assets/screenshots/Keep your favorite looks handy.jpg",
        summary:
          "Bookmark outfit favoritmu ke dalam Library untuk membangun koleksi digital wardrobe-mu sendiri. Buka kembali kapan saja atau gunakan sebagai referensi untuk acara berikutnya.",
        bullets: [
          "Simpan semua outfit look favoritmu di satu tempat yang rapi",
          "Cek detail material kain dan warna pastel dengan cepat",
          "Gunakan kembali look tersimpan sebagai inspirasi occasion mendatang",
        ],
      },
    ],
  },

  features: {
    label: "Yang Kami Tawarkan",
    title: "Semua yang Kamu Butuhkan untuk",
    title_accent: "Menemukan Signature Style-mu",
    desc: "Mulai dari personal color analysis hingga perencanaan outfit untuk setiap occasion, Lume Style menghadirkan semuanya dalam satu aplikasi.",
    cards: [
      {
        icon: "🎨",
        title: "Color Analysis",
        desc: "Temukan warna yang bikin kamu tampak lebih glowing lewat palet warna 12 musim yang disesuaikan dengan skin tone-mu.",
      },
      {
        icon: "📐",
        title: "Body Proportions",
        desc: "Kenali body shape dan proporsi torso-mu untuk menemukan potongan kerah dan siluet pakaian yang paling pas.",
      },
      {
        icon: "📅",
        title: "Occasion Planner",
        desc: "Siapkan outfit untuk acara mendatang dengan memadukan dresscode, mood yang diinginkan, dan foto referensi.",
      },
      {
        icon: "👗",
        title: "Curated Looks",
        desc: "Eksplor 5 rekomendasi outfit yang dikurasi khusus untuk setiap acara dan divisualisasikan langsung pada avatarmu.",
      },
      {
        icon: "💡",
        title: "Styling Insights",
        desc: "Pahami styling rules di balik setiap rekomendasi outfit lewat penjelasan yang simpel dan mudah dipahami.",
      },
      {
        icon: "🛍️",
        title: "Shop & Bookmark",
        desc: "Cari item pakaian serupa secara online lewat visual search dan simpan look favoritmu ke dalam Library.",
      },
    ],
  },

  cta: {
    label: "Coba Versi Beta",
    title: "Siap Menemukan",
    title_accent: "Best Style-mu?",
    desc: "Mulai temukan warna dan outfit yang benar-benar cocok buat kamu. Ikuti beta iOS Lume Style sekarang lewat Apple TestFlight.",
    btn: "Gabung di Apple TestFlight",
    tagline: "Public Beta iOS Gratis via TestFlight",
  },

  footer: {
    tagline: "Styled to make you shine.",
    pages_title: "Halaman",
    contact_title: "Kontak",
    contact_email: "bryansamuelangka@gmail.com",
    copyright: "© 2026 Lume Style Developers. All rights reserved.",
  },
};

export const messages = { en, id };

export function isLocale(v: string | undefined): v is Locale {
  return v === "en" || v === "id";
}
