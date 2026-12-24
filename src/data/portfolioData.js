// Portfolio Data - Tüm içerikler güncel CV ve gerçek projelere göre düzenlenmiştir

export const personalInfo = {
  name: "Ferhat Sezgin",
  initials: "FS",
  eyebrow: "YAZILIM GELİŞTİRİCİ · KOCAELİ & İSTANBUL",
  headlineMain: "Kendi ürünlerimi geliştiriyor,",
  headlineMuted: "işletmeler için web, mobil ve özel yazılımlar yapıyorum.",
  title: "Frontend & Full Stack Developer",
  subtitle: "React 19, Next.js 16, React Native & TypeScript ile ölçeklenebilir dijital ürünler.",
  bio: `Kocaeli Üniversitesi Bilişim Sistemleri Mühendisliği son sınıf öğrencisiyim. Next.js, React Native (Expo), Electron.js ve TypeScript ile çok kiracılı (multi-tenant), gerçek zamanlı ve çapraz platform yazılımlar geliştiriyorum. İç Mimarlık geçmişimin getirdiği tasarım hassasiyetini modern yazılım mimarisiyle birleştirerek hızlı, sade ve sonuç odaklı ürünler üretiyorum.`,
  email: "ferhatsezgin07@gmail.com",
  phone: "+90 541 243 4716",
  phoneHref: "tel:+905412434716",
  whatsappNumber: "905412434716",
  location: "Kocaeli - İstanbul, Türkiye",
  avatar: "/profil.jpeg",
  resumeUrl: "/Ferhat_Sezgin_cv.pdf",
};

export const socialLinks = {
  github: "https://github.com/FerhatSezgin",
  linkedin: "https://linkedin.com/in/ferhatsezgin0",
};

export const navLinks = [
  { name: "Ana Sayfa", href: "#home" },
  { name: "Hizmetler", href: "#services" },
  { name: "Portfolyo", href: "#projects" },
  { name: "Blog", href: "#blog" },
  { name: "Hakkımda", href: "#about" },
  { name: "İletişim", href: "#contact" },
];

export const services = [
  {
    id: "web-sitesi",
    number: "01",
    title: "Web Sitesi",
    description:
      "Hızlı açılan, mobil uyumlu ve kolay yönetilen kurumsal siteler; gerekirse arkasında size özel bir yönetim paneli.",
    highlights: [
      "Next.js & React ile modern, responsive ve sade arayüz",
      "SEO uyumlu temiz kod ve yüksek Core Web Vitals skoru",
      "İsteğe bağlı özel admin paneli veya içerik yönetimi",
    ],
  },
  {
    id: "web-uygulama",
    number: "02",
    title: "SaaS & Web Uygulaması",
    description:
      "İş süreçlerinize özel çok kiracılı (multi-tenant) paneller, canlı harita takibi ve gerçek zamanlı yönetim sistemleri.",
    highlights: [
      "Next.js, TypeScript, TanStack Query & Zustand mimarisi",
      "Socket.IO, Redis Pub/Sub ve BullMQ ile gerçek zamanlı akış",
      "PostgreSQL & Prisma ORM ile güvenli veritabanı tasarımı",
    ],
  },
  {
    id: "mobil-uygulama",
    number: "03",
    title: "Mobil Uygulama",
    description:
      "React Native ve Expo ile tek kod tabanından iOS ve Android uygulamaları; canlı GPS takibi ve saha çözümleri dahil.",
    highlights: [
      "iOS & Android için yüksek performanslı React Native geliştirme",
      "Arka plan konum takibi, bildirimler ve çevrimdışı destek",
      "NativeWind ile modern, akıcı mobil arayüz tasarımı",
    ],
  },
  {
    id: "masaustu-otomasyon",
    number: "04",
    title: "Masaüstü POS & Eklenti",
    description:
      "Electron.js tabanlı masaüstü uygulamaları, termal fiş yazıcı entegrasyonu ve özel Chrome eklentileri.",
    highlights: [
      "Windows POS sistemleri ve IPC sessiz 80mm termal yazıcı desteği",
      "Manifest V3 Chrome eklentileri ve canlı veri yakalama",
      "Platformlar arası senkronize monorepo mimarisi",
    ],
  },
  {
    id: "seo-performans",
    number: "05",
    title: "SEO & Performans",
    description:
      "Sitenizin Google'da üst sıralarda görünmesi, hızlı açılması ve dönüşüm odaklı çalışması için teknik optimizasyon.",
    highlights: [
      "Sayfa hızı, görsel ve bundle optimizasyonu",
      "Teknik SEO, meta yapılandırması ve yapısal veriler",
      "Playwright E2E testleri ve Sentry hata izleme",
    ],
  },
  {
    id: "bakim-destek",
    number: "06",
    title: "Bakım & Sürekli Destek",
    description:
      "Yayındaki siteleriniz ve uygulamalarınız için düzenli güncelleme, yeni modül geliştirme ve teknik destek.",
    highlights: [
      "Hata giderme ve güvenlik güncellemeleri",
      "Vercel, Cloudflare Workers ve CI/CD yayın süreçleri",
      "Sürekli performans takibi ve yeni özellik ekleme",
    ],
  },
];

export const featuredProjects = [
  {
    id: "surat-paket",
    title: "SuratPaket — Lojistik & POS Ekosistemi",
    category: "Kendi ürünüm · Monorepo",
    domain: "suratpaket.com",
    image: "/projects/suratpaket.jpg",
    description:
      "Yemeksepeti, Trendyol Go, Getir ve Migros siparişlerini anında yakalayan; Next.js canlı harita paneli, Electron POS ve NestJS/Redis backend'den oluşan 5 uygulamalı ekosistem.",
    technologies: ["Next.js 16", "TypeScript", "NestJS", "Socket.IO", "Electron"],
    githubUrl: "https://github.com/FerhatSezgin",
    liveUrl: "https://suratpaket.com/",
  },
  {
    id: "ridvan-hali",
    title: "Rıdvan Halı Web Sitesi",
    category: "Müşteri projesi",
    domain: "ferhatsezgin.github.io/ridvanhali-web-sitesi",
    image: null,
    useLivePreview: true,
    description:
      "Rıdvan Halı için tasarlanmış, ürün ve hizmetleri modern, hızlı ve mobil uyumlu bir vitrinle sunan kurumsal web sitesi.",
    technologies: ["HTML / CSS", "JavaScript", "Responsive"],
    githubUrl: "https://github.com/FerhatSezgin/ridvanhali-web-sitesi",
    liveUrl: "https://ferhatsezgin.github.io/ridvanhali-web-sitesi/",
  },
  {
    id: "suratpaket-mobil",
    title: "SuratPaket Mobil — Kurye Saha Paneli",
    category: "Kendi ürünüm · Mobil Uygulama",
    domain: "suratpaket.com",
    mobileImages: ["/projects/suratpaket-mobile.jpg"],
    mobileBadge: "REACT NATIVE · EXPO",
    mobileHighlights: [
      "Arka plan canlı GPS takibi & gürültü filtresi",
      "Anlık sipariş atama ve teslimat bildirimleri",
      "Web & POS paneliyle gerçek zamanlı senkronizasyon",
    ],
    description:
      "Sahadaki kuryeler için React Native ve Expo ile geliştirilen; arka plan GPS takibi, akıllı görev akışı ve anlık bildirim destekli mobil uygulama.",
    technologies: ["React Native", "Expo", "NativeWind", "Socket.IO"],
    githubUrl: "https://github.com/FerhatSezgin",
    liveUrl: "https://suratpaket.com/",
  },
  {
    id: "rpg-mobile-game",
    title: "Küllerin Kalesi — Mobil Aksiyon RPG",
    category: "Kendi ürünüm · Mobil Oyun",
    domain: "LordFero RPG",
    mobileImages: [
      "/projects/rpg-equipment.jpg",
      "/projects/rpg-dungeon.jpg",
      "/projects/rpg-skills.jpg",
    ],
    description:
      "Zindan ilerleme haritası, ekipman kuşanma/dövme sistemi, boss savaşları ve yükseltilebilir büyü kartı ağacına sahip mobil RPG oyunu.",
    technologies: ["Unity", "C#", "Game UI", "Mobile RPG"],
    githubUrl: "https://github.com/FerhatSezgin",
    liveUrl: null,
  },
];

export const stats = [
  { label: "Senkronize App", value: "5+" },
  { label: "Aktif Proje", value: "10+" },
  { label: "Bilişim Müh.", value: "Son Sınıf" },
];

export const techStack = [
  "React 19",
  "Next.js 16",
  "TypeScript",
  "React Native (Expo)",
  "Tailwind CSS",
  "Electron.js",
  "NestJS",
  "PostgreSQL & Prisma",
  "Redis & BullMQ",
  "Socket.IO",
  "Turborepo",
  "Chrome Extension (MV3)",
  "Playwright",
  "Unity & C#",
];

export const experiences = [
  {
    id: 1,
    company: "SuratPaket (Kendi Ürünüm)",
    position: "Full Stack & Frontend Architect",
    duration: "2024 - Günümüz",
    description:
      "Turborepo & pnpm monorepo üzerinde 5 senkronize uygulama: Next.js 16 canlı harita paneli, Electron 80mm POS, React Native kurye uygulaması, Manifest V3 Chrome eklentisi ve NestJS/PostgreSQL/Redis gerçek zamanlı backend.",
  },
  {
    id: 2,
    company: "Freelance & Kişisel Projeler",
    position: "Frontend & Mobil Geliştirici",
    duration: "2023 - Günümüz",
    description:
      "İşletmeler için modern kurumsal web siteleri (Rıdvan Halı vb.), özel arayüzler ve Unity/C# ile mobil RPG oyun geliştirme.",
  },
];

export const education = [
  {
    id: 1,
    school: "Kocaeli Üniversitesi",
    degree: "Bilişim Sistemleri Mühendisliği (Lisans)",
    duration: "2023 - Günümüz",
    location: "Kocaeli",
  },
  {
    id: 2,
    school: "Akdeniz Üniversitesi",
    degree: "İç Mimarlık (Lisans)",
    duration: "2019 - 2023",
    location: "Antalya",
  },
];
