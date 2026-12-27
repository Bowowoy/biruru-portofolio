/**
 * ============================================================================
 *  STUDIO PORTFOLIO — KONFIGURASI UTAMA (FULL CUSTOMIZABLE)
 * ============================================================================
 *  Kamu bisa mengedit file ini langsung lewat kode ATAU langsung secara visual
 *  melalui tombol "Customize" di kanan atas website (tidak perlu coding!).
 *
 *  Semua perubahan visual yang kamu buat di panel Customize otomatis tersimpan
 *  di browser (localStorage), dan bisa di-Export menjadi file JSON / config.js
 *  untuk disimpan permanen saat deploy ke Vercel, Netlify, atau GitHub Pages.
 */

window.DEFAULT_PORTFOLIO_CONFIG = {
  // 1. IDENTITAS BRAND & TEKS UTAMA
  site: {
    brandName: "Biruru Graphics",
    logoText: "Biruru Graphics",
    role: "Packaging • Streetwear • Social Media • Video",
    greeting: "Berkarya bersama Biruru!",
    tagline:
      "Pekerja kreatif independen yang berfokus pada Packaging Design, Streetwear Apparel, dan Social Media Content yang berdampak dan beribu seru.",
    email: "lintangsquad26@gmail.com",
    location: "Kebumen, Indonesia",
    availability: "Available for Works & Collaborations",
    copyright: "© 2026 Biruru Graphics. All works reserved.",
    ctaLabel: "Start a Project",
    showCustomizer: true,   // Ubah ke false untuk menyembunyikan & menonaktifkan tombol Customize
    socials: [
      { label: "Instagram", url: "https://instagram.com/" },
      { label: "Tiktok", url: "https://behance.net/" },
      { label: "Pinterest", url: "https://dribbble.com/" },
      { label: "LinkedIn", url: "https://linkedin.com/" }
    ]
  },

  // 2. TEMA VISUAL, TIPOGRAFI & GRID LAYOUT
  theme: {
    preset: "gallery-white",
    bgColor: "#FFFFFF",
    surfaceColor: "#F6F6F4",
    textColor: "#111111",
    mutedColor: "#666666",
    accentColor: "#E0472E",
    borderColor: "#E6E6E2",
    overlayBg: "rgba(15, 15, 15, 0.86)",
    overlayText: "#FFFFFF",
    fontHeading: "Plus Jakarta Sans",
    fontBody: "Space Grotesk",
    gridColumns: 3,         // 2, 3, atau 4
    gridGap: 18,            // px (0 - 40)
    cardRadius: 4,          // px (0 - 24)
    cardAspect: "4 / 3",    // "4 / 3", "1 / 1", "3 / 4", "16 / 10"
    showCaptions: "hover"   // "hover" (mirip Smirap) atau "always"
  },

  // 3. HALAMAN ABOUT & CONTACT
  about: {
    headline: "Visual berani yang membuat produk, pakaian, dan brand mudah diingat.",
    bio: [
      "Halo! Saya adalah seorang graphic designer yang membantu brand F&B, label streetwear, dan bisnis kreatif membangun identitas visual yang kuat—mulai dari rak toko hingga feed media sosial.",
      "Terinspirasi oleh seni pop geometris, tipografi editorial, dan kultur jalanan, setiap karya dirancang agar tampil menonjol secara visual sekaligus fungsional untuk kebutuhan produksi cetak maupun digital.",
      "Tersedia untuk proyek freelance, retainer konten sosial bulanan, kolaborasi capsule streetwear, serta konsultasi kemasan produk."
    ],
    services: [
      {
        title: "Packaging Design",
        desc: "Konsep struktur kemasan, ilustrasi label, dieline siap cetak, mockup realistis untuk F&B, skincare, kopi, dan produk retail."
      },
      {
        title: "Streetwear Design",
        desc: "Ilustrasi grafis kaos & hoodie, tech-pack sablon/DTG/bordir, woven label, hangtag, hingga arahan visual lookbook drop."
      },
      {
        title: "Social Media Design",
        desc: "Sistem visual Instagram feed & carousel, template story/reels berkonversi tinggi, poster peluncuran kampanye, dan brand kit."
      }
    ],
    clients: [
      "Sola Roastery",
      "Olio Nuovo Estate",
      "Botanica Soda Co.",
      "System//01 Apparel",
      "Koma Matcha Bar",
      "Distrik Skate Co.",
      "Vero Essentials",
      "Atlas Street Lab"
    ]
  },

  // 4. KATEGORI PORTFOLIO (Bisa ditambah / diubah)
  categories: [
    "All",
    "Packaging Design",
    "Streetwear Design",
    "Social Media Design",
    "Video"
  ],

  // 5. DAFTAR PROYEK PORTFOLIO (9 Showcase Berkualitas Tinggi)
  projects: [
    {
      id: "sola-coffee-roast",
      title: "Sola Specialty Coffee",
      category: "Packaging Design",
      year: "2026",
      client: "Sola Roastery",
      shortDesc: "Identitas visual & kemasan kaleng kopi single-origin bergaya pop-art geometris.",
      fullStory:
        "Sola Roastery membutuhkan sistem kemasan yang langsung mencuri perhatian di rak kafe maupun foto e-commerce. Kami merancang modul grafis geometris dengan kombinasi warna cobalt blue, vermilion, mustard, dan cream agar mudah dibedakan tiap varian origin—lengkap dengan versi kaleng silinder 250g dan gusset pouch kraft.",
      deliverables: ["Tin Can Packaging", "Kraft Bag Label", "Color Coding System", "Print Ready Dieline"],
      palette: ["#1847B7", "#E0472E", "#F2B705", "#F7F4EB"],
      cover: "assets/pkg-coffee-roast.jpg",
      gallery: [
        "assets/pkg-coffee-roast.jpg",
        "assets/soc-campaign-grid.svg"
      ],
      externalUrl: ""
    },
    {
      id: "ghost-oversized-hoodie",
      title: "Ghost Print Hoodie",
      category: "Streetwear Design",
      year: "2026",
      client: "Atlas Street Lab",
      shortDesc: "Ilustrasi back-print sablon plastisol untuk hoodie heavyweight 420gsm washed charcoal.",
      fullStory:
        "Dirancang sebagai centerpiece koleksi Autumn/Winter, grafik ini menggabungkan tipografi cair bergaya retro-psychedelic dengan tekstur halftone kasar agar menyatu sempurna dengan kain cotton fleece washed charcoal. Menggunakan separasi 3 warna (acid lime, cream, burnt orange) untuk efisiensi produksi sablon manual.",
      deliverables: ["Back-Print Illustration", "Color Separation", "Tech Pack", "Apparel Mockup"],
      palette: ["#2E3132", "#C9F23D", "#E66A33", "#EFEAE0"],
      cover: "assets/str-graphic-hoodie.jpg",
      gallery: [
        "assets/str-graphic-hoodie.jpg",
        "assets/soc-launch-stories.svg"
      ],
      externalUrl: ""
    },
    {
      id: "sola-social-carousel",
      title: "Color-Block Carousel Kit",
      category: "Social Media Design",
      year: "2026",
      client: "Sola Roastery",
      shortDesc: "Sistem template carousel Instagram 1080×1350 dengan tipografi Swiss yang kontras.",
      fullStory:
        "Untuk menjaga konsistensi komunikasi pasca-rebranding, kami membangun sistem 24 template media sosial yang modular. Setiap slide mengandalkan blok warna primer, grid ketat, dan hierarki copywriting cepat baca agar audiens terus menggeser hingga tombol CTA terakhir.",
      deliverables: ["24 Carousel Templates", "Story Promo Kit", "Typography Grid", "Social Guidelines"],
      palette: ["#1847B7", "#E0472E", "#F2B705", "#111111"],
      cover: "assets/soc-campaign-grid.svg",
      gallery: [
        "assets/soc-campaign-grid.svg",
        "assets/pkg-coffee-roast.jpg"
      ],
      externalUrl: ""
    },
    {
      id: "botanica-soda-cans",
      title: "Botanica Sparkling Soda",
      category: "Packaging Design",
      year: "2025",
      client: "Botanica Beverage Co.",
      shortDesc: "Ilustrasi label kaleng soda botani 3 rasa dengan nuansa floral pop yang segar.",
      fullStory:
        "Tiga varian rasa—Orange Blossom & Marigold, Hibiscus & Rose, serta Yuzu & Elderflower—diterjemahkan menjadi ilustrasi wrap-around yang hidup di atas permukaan aluminium dingin. Kontras tipografi tebal berlapis memastikan nama produk tetap terbaca dari jarak jauh di etalase supermarket.",
      deliverables: ["3 SKU Can Artwork", "Custom Botanical Illustration", "Typography Lockup", "3D Mockup"],
      palette: ["#F58B2D", "#EA4E5D", "#3CB1A4", "#182422"],
      cover: "assets/pkg-craft-soda.jpg",
      gallery: [
        "assets/pkg-craft-soda.jpg"
      ],
      externalUrl: ""
    },
    {
      id: "system-capsule-tees",
      title: "System // Capsule 01",
      category: "Streetwear Design",
      year: "2025",
      client: "System Apparel",
      shortDesc: "Rangkaian kaos grafis retro-futuristik lengkap dengan woven neck label & hangtag.",
      fullStory:
        "Kapsul debut berisi 3 colorway heavyweight tee (cream, forest green, charcoal black) yang mengusung estetika diagram teknis sci-fi era 90-an. Selain ilustrasi utama di dada/punggung, kami merancang detail produksi penuh seperti woven neck label, size tag, dan hangtag barcode siap cetak.",
      deliverables: ["3 Graphic Tees", "Woven Neck Label", "Custom Hangtag", "Production Specs"],
      palette: ["#F3ECE0", "#1E4D3B", "#1A1B1E", "#B84C32"],
      cover: "assets/str-varsity-tee.jpg",
      gallery: [
        "assets/str-varsity-tee.jpg",
        "assets/str-graphic-hoodie.jpg"
      ],
      externalUrl: ""
    },
    {
      id: "streetwear-drop-stories",
      title: "Drop Launch Stories 9:16",
      category: "Social Media Design",
      year: "2025",
      client: "Atlas Street Lab",
      shortDesc: "Kampanye story & reels vertikal untuk pengumuman rilis hoodie edisi terbatas.",
      fullStory:
        "Rangkaian materi promosi vertikal 9:16 yang dirancang khusus untuk membangun urgensi selama 72 jam sebelum perilisan kapsul. Menggunakan perpaduan countdown timer kontras tinggi, palet acid lime/burnt orange/emerald, dan call-to-action bersih yang ramah layar ponsel.",
      deliverables: ["12 Story Templates", "Countdown Posters", "Reels Cover Pack", "Launch Calendar"],
      palette: ["#111111", "#C9F23D", "#E65224", "#124E3B"],
      cover: "assets/soc-launch-stories.svg",
      gallery: [
        "assets/soc-launch-stories.svg",
        "assets/str-graphic-hoodie.jpg"
      ],
      externalUrl: ""
    },
    {
      id: "olio-nuovo-bottle",
      title: "Olio Nuovo Olive Oil",
      category: "Packaging Design",
      year: "2025",
      client: "Olio Nuovo Estate",
      shortDesc: "Desain label botol minyak zaitun premium dengan aksen foil emas dan ilustrasi mosaik.",
      fullStory:
        "Menghadirkan kehangatan tradisi Mediterania dalam komposisi grid modern. Label berbahan kertas bertekstur katun ini memadukan ilustrasi pohon zaitun geometris, warna terakota dan hijau zamrud, serta aksen hot-stamp gold foil yang elegan di bawah cahaya alami.",
      deliverables: ["Glass Bottle Label", "Gold Foil Stamping", "Neck Seal Design", "Editorial Mockup"],
      palette: ["#2E6B4F", "#B6543A", "#C9A652", "#F5F0E6"],
      cover: "assets/pkg-botanical-oil.jpg",
      gallery: [
        "assets/pkg-botanical-oil.jpg"
      ],
      externalUrl: ""
    },
    {
      id: "pop-skate-decks",
      title: "Kinetic Skate Deck Series",
      category: "Streetwear Design",
      year: "2024",
      client: "Distrik Skate Co.",
      shortDesc: "Triptych ilustrasi papan skateboard bergaya pop-art geometris untuk pameran lokal.",
      fullStory:
        "Seri 3 papan maple 7-ply yang dirancang agar berdiri kuat sebagai unit tunggal maupun saling terhubung saat dipajang berdampingan di galeri dan toko streetwear. Menggunakan warna solid berani dengan garis vektor tegas agar tahan terhadap proses heat-transfer print.",
      deliverables: ["3 Deck Illustrations", "Exhibition Poster", "Sticker Pack", "Heat-Transfer Files"],
      palette: ["#D92B2B", "#1453A8", "#F2BD1D", "#121212"],
      cover: "assets/str-skate-deck.jpg",
      gallery: [
        "assets/str-skate-deck.jpg"
      ],
      externalUrl: ""
    },
    {
      id: "koma-matcha-feed",
      title: "Koma Matcha Feed Grid",
      category: "Social Media Design",
      year: "2026",
      client: "Koma Matcha Bar",
      shortDesc: "Arahan grid Instagram 3×3 terpadu untuk peluncuran brand matcha bar modern.",
      fullStory:
        "Kami membangun sistem visual Instagram yang seimbang antara warna hijau matcha segar, krem hangat, hitam arang, dan aksen oranye cerah. Setiap baris grid dirancang memiliki ritme antara tipografi bold, grafis produk minimalis, dan informasi edukatif pelanggan.",
      deliverables: ["9-Post Launch Grid", "Highlight Icons", "Color Palette Guide", "Monthly Template"],
      palette: ["#2E7D4F", "#7CD992", "#F6F1E4", "#E8623C"],
      cover: "assets/soc-brand-system.svg",
      gallery: [
        "assets/soc-brand-system.svg"
      ],
      externalUrl: ""
    }
  ]
};
