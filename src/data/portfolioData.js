// Portfolio Data - Tüm içerikleri buradan kolayca güncelleyebilirsiniz

export const personalInfo = {
  name: "Ferhat Sezgin",
  initials: "FS",
  eyebrow: "YAZILIM GELİŞTİRİCİ · İSTANBUL",
  headlineMain: "Kendi ürünlerimi geliştiriyor,",
  headlineMuted: "işletmeler için web sitesi ve uygulama yapıyorum.",
  title: "Full Stack Developer",
  subtitle: "React, Next.js ve modern web teknolojileriyle hızlı, sade ve sonuç odaklı dijital ürünler.",
  bio: `Merhaba! Ben Ferhat Sezgin. Modern web teknolojileri ile hızlı açılan, kullanıcı dostu ve sürdürülebilir web siteleri ile özel yazılımlar geliştiriyorum. Hem kendi ürünlerimi üretiyor hem de işletmelerin dijital süreçlerini kolaylaştıran çözümler sunuyorum.`,
  email: "ferhatsezgin07@gmail.com",
  location: "İstanbul, Türkiye",
  avatar: "/profil.jpeg",
  resumeUrl: "/Ferhat_Sezgin_cv.pdf",
  // İstersen kendi numaranı ekleyebilirsin (ör: "905551234567")
  whatsappNumber: "",
};

export const socialLinks = {
  github: "https://github.com/FerhatSezgin",
  linkedin: "https://linkedin.com/in/",
};

export const navLinks = [
  { name: "Ana Sayfa", href: "#home" },
  { name: "Hizmetler", href: "#services" },
  { name: "Portfolyo", href: "#projects" },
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
      "Modern, responsive ve sade arayüz tasarımı",
      "SEO uyumlu temiz kod ve yüksek Core Web Vitals skoru",
      "İsteğe bağlı özel admin paneli veya içerik yönetimi",
    ],
  },
  {
    id: "e-ticaret",
    number: "02",
    title: "E-ticaret",
    description:
      "Ürünlerinizi kendi sitenizden satmanız için ürün, sipariş ve ödeme yönetimi olan hızlı online mağaza.",
    highlights: [
      "Sepet, sipariş takibi ve stok yönetimi",
      "Güvenli ödeme altyapısı entegrasyonu",
      "Dönüşüm odaklı mobil alışveriş deneyimi",
    ],
  },
  {
    id: "web-uygulama",
    number: "03",
    title: "Özel Web Uygulaması",
    description:
      "İş süreçlerinize özel geliştirilen SaaS panelleri, CRM, muhasebe ve yönetim sistemleri.",
    highlights: [
      "React & Next.js tabanlı yüksek performanslı arayüzler",
      "Rol bazlı yetkilendirme ve güvenli API mimarisi",
      "Veritabanı tasarımı (SQL / NoSQL) ve raporlama",
    ],
  },
  {
    id: "seo-performans",
    number: "04",
    title: "SEO & Performans",
    description:
      "Sitenizin Google'da bulunması, hızlı açılması ve gelen ziyaretçinin ne yaptığını görmeniz için teknik çalışma.",
    highlights: [
      "Sayfa hızı, görsel ve bundle optimizasyonu",
      "Teknik SEO, meta yapılandırması ve yapısal veriler",
      "Analytics ve dönüşüm takibi kurulumu",
    ],
  },
  {
    id: "web-analiz",
    number: "05",
    title: "Web Sitesi Analizi",
    description:
      "Mevcut sitenizin hız, güvenlik, mobil uyumluluk ve UX eksiklerini öncelik sırasıyla anlatan teknik rapor.",
    highlights: [
      "Lighthouse performans ve erişilebilirlik incelemesi",
      "Mobil deneyim ve tasarım tutarlılığı kontrolü",
      "Uygulanabilir, önceliklendirilmiş iyileştirme listesi",
    ],
  },
  {
    id: "bakim-destek",
    number: "06",
    title: "Bakım & Sürekli Destek",
    description:
      "Yayındaki siteleriniz ve uygulamalarınız için düzenli güncelleme, yeni özellik geliştirme ve teknik destek.",
    highlights: [
      "Hata giderme ve güvenlik güncellemeleri",
      "Yeni sayfa ve modül eklemeleri",
      "Yedekleme, domain ve yayın (deploy) yönetimi",
    ],
  },
];

export const featuredProjects = [
  {
    id: "surat-paket",
    title: "SuratPaket",
    category: "Kendi ürünüm",
    domain: "suratpaket.com",
    image: "/projects/suratpaket.jpg",
    description:
      "Yemeksepeti, Trendyol Go ve Migros Yemek siparişlerini anında yakalayan, akıllı atama algoritmasıyla kuryelerle eşleştiren bulut tabanlı kurye operasyon platformu.",
    technologies: ["React", "Next.js", "Canlı Takip", "SaaS"],
    githubUrl: "https://github.com/FerhatSezgin",
    liveUrl: "https://suratpaket.com/",
    theme: "dark",
    mockupTag: "KURYE & TESLİMAT PLATFORMU",
    mockupTitle: "Teslimat süreçlerinizi tek noktadan yönetin.",
    mockupMetrics: [
      { label: "Yakalama", value: "1 sn" },
      { label: "Tasarruf", value: "%30" },
      { label: "SLA", value: "99.9%" },
    ],
  },
  {
    id: "ridvan-hali",
    title: "Rıdvan Halı Web Sitesi",
    category: "Müşteri projesi",
    domain: "ferhatsezgin.github.io/ridvanhali-web-sitesi",
    image: null,
    useLivePreview: true,
    description:
      "Rıdvan Halı için tasarlanmış, ürün ve hizmetleri modern ve mobil uyumlu bir vitrinle sunan kurumsal web sitesi.",
    technologies: ["HTML / CSS", "JavaScript", "Responsive"],
    githubUrl: "https://github.com/FerhatSezgin/ridvanhali-web-sitesi",
    liveUrl: "https://ferhatsezgin.github.io/ridvanhali-web-sitesi/",
    theme: "light",
    mockupTag: "KURUMSAL WEB SİTESİ",
    mockupTitle: "Rıdvan Halı Kurumsal Vitrin.",
    mockupMetrics: [
      { label: "Tasarım", value: "Modern" },
      { label: "Uyum", value: "Mobil" },
      { label: "Hız", value: "Yüksek" },
    ],
  },
  {
    id: "muhasebe-app",
    title: "Muhasebe Uygulaması",
    category: "Kendi ürünüm",
    domain: "muhasebe.ferhatsezgin.dev",
    description:
      "Küçük ve orta ölçekli işletmeler için gelir-gider, cari hesap ve raporlama yönetimi sunan masaüstü/web çözümü.",
    technologies: ["C#", "SQL Server", "Raporlama"],
    githubUrl: "https://github.com/FerhatSezgin/muhasebeuygulamasi",
    liveUrl: null,
    theme: "slate",
    mockupTag: "FİNANS & CARİ TAKİP",
    mockupTitle: "İşletmenizin finansı tek ekranda.",
    mockupMetrics: [
      { label: "Aylık Gelir", value: "₺148.500" },
      { label: "Aktif Cari", value: "64" },
      { label: "Bekleyen Fatura", value: "5" },
    ],
  },
  {
    id: "iq-test-game",
    title: "IQ Test Game",
    category: "Kendi ürünüm",
    domain: "iqtest.ferhatsezgin.dev",
    description:
      "Mantık, örüntü ve hız odaklı aşamalı soru yapısına sahip etkileşimli zeka testi ve skor takip oyunu.",
    technologies: ["React", "JavaScript", "Game Logic"],
    githubUrl: "https://github.com/FerhatSezgin/iqtestgame",
    liveUrl: null,
    theme: "light",
    mockupTag: "İNTERAKTİF OYUN",
    mockupTitle: "Görsel mantık ve hızını test et.",
    mockupMetrics: [
      { label: "Seviye", value: "20+" },
      { label: "Skor", value: "128 IQ" },
      { label: "Süre", value: "04:12" },
    ],
  },
];

export const stats = [
  { label: "Yıl Deneyim", value: "2+" },
  { label: "Tamamlanan Proje", value: "10+" },
  { label: "Aktif Teknoloji", value: "10+" },
];

export const techStack = [
  "React",
  "Next.js",
  "JavaScript",
  "HTML / CSS",
  "C#",
  "SQL Server",
  "PHP",
  "Git & GitHub",
  "Unity",
];

export const experiences = [
  {
    id: 1,
    company: "Tech Şirketi",
    position: "Frontend Developer",
    duration: "2024 - Günümüz",
    description:
      "React ile modern web uygulamaları geliştirme, performans iyileştirme ve ekip içi code review.",
    technologies: ["React", "JavaScript", "CSS"],
  },
  {
    id: 2,
    company: "Startup",
    position: "Junior Full Stack Developer",
    duration: "2023 - 2024",
    description:
      "Web panelleri ve API entegrasyonları geliştirme, yeni özelliklerin canlıya alınması.",
    technologies: ["JavaScript", "C#", "SQL"],
  },
  {
    id: 3,
    company: "Freelance",
    position: "Web Developer",
    duration: "2022 - 2023",
    description:
      "İşletmeler için kurumsal web siteleri, özel arayüzler ve bakım çalışmaları.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP"],
  },
];
