// Blog Yazıları - Yeni yazı eklemek için bu diziye obje eklemeniz yeterli

export const blogPosts = [
  {
    id: "kurumsal-web-sitesi-rehberi",
    category: "Web & SEO",
    date: "2026-12-18",
    dateLabel: "18 Ara 2026",
    readTime: "5 dk okuma",
    title: "İşletmeniz İçin Kurumsal Web Sitesi Yaptırırken Dikkat Edilmesi Gereken 7 Nokta",
    excerpt:
      "Hızlı açılan, mobil uyumlu ve Google'da üst sıralara çıkan bir kurumsal web sitesi nasıl olmalı? Bütçenizi doğru kullanmak için temel kontrol listesi.",
    sections: [
      {
        heading: "1. Mobil Öncelikli Tasarım ve Hız",
        body: "Ziyaretçilerin %70'inden fazlası sitenize telefonundan giriyor. Sayfanın 2 saniyenin altında açılması hem kullanıcıyı sitede tutar hem de Google sıralamanızı doğrudan yükseltir.",
      },
      {
        heading: "2. Net Değer Önerisi ve Hızlı İletişim",
        body: "Ana sayfaya giren bir müşteri ilk 5 saniyede ne iş yaptığınızı, hangi bölgede hizmet verdiğinizi ve size tek tıkla (WhatsApp, telefon veya form) nasıl ulaşacağını görebilmelidir.",
      },
      {
        heading: "3. Teknik SEO Temelleri",
        body: "Doğru başlık hiyerarşisi (H1–H3), optimize edilmiş görseller, temiz URL yapısı ve meta açıklamalar olmadan en şık tasarım bile arama sonuçlarında görünmez.",
      },
      {
        heading: "4. Kolay Yönetilebilir Altyapı",
        body: "Yeni ürün, referans veya duyuru eklemek için her seferinde yazılım maliyeti çıkarmayan, size özel veya modern bir içerik altyapısı tercih edilmelidir.",
      },
    ],
  },
  {
    id: "turborepo-monorepo-mimarisi",
    category: "Yazılım Mimarisi",
    date: "2026-12-10",
    dateLabel: "10 Ara 2026",
    readTime: "7 dk okuma",
    title: "Next.js, React Native ve Electron ile Monorepo (Turborepo) Mimarisi",
    excerpt:
      "Web paneli, mobil uygulama ve masaüstü POS sistemini tek depoda yönetirken tip güvenliğini (OpenAPI/Orval) ve geliştirme hızını nasıl koruyoruz?",
    sections: [
      {
        heading: "Neden Monorepo?",
        body: "Birden fazla istemci (web, mobil, masaüstü, Chrome eklentisi) aynı backend ile konuştuğunda, API şemalarını ve ortak iş kurallarını tek bir pnpm/Turborepo çatısında paylaşmak versiyon uyumsuzluklarını tamamen ortadan kaldırır.",
      },
      {
        heading: "Contract-First API ve Orval",
        body: "Backend'de tanımlanan OpenAPI şemasından otomatik TypeScript tipleri ve TanStack Query hook'ları üretmek, frontend ile backend arasındaki entegrasyon hatalarını derleme aşamasında yakalamanızı sağlar.",
      },
      {
        heading: "Ortak Bileşenler ve Cache Avantajı",
        body: "Turborepo'nun akıllı build cache mekanizması sayesinde sadece değişen paketler yeniden derlenir; CI/CD süreleri ciddi oranda kısalır.",
      },
    ],
  },
  {
    id: "gercek-zamanli-kurye-takibi",
    category: "Backend & Sistem",
    date: "2026-12-02",
    dateLabel: "2 Ara 2026",
    readTime: "6 dk okuma",
    title: "Gerçek Zamanlı Kurye Takibi: Socket.IO, Redis Pub/Sub ve BullMQ",
    excerpt:
      "Çok kiracılı (multi-tenant) bir lojistik sisteminde anlık GPS konumlarını ve yüksek hacimli sipariş akışını kesintisiz yönetmenin mimari yolu.",
    sections: [
      {
        heading: "Multi-Tenant Oda İzolasyonu",
        body: "Her işletmenin kendi kurye ve sipariş akışını yalnızca yetkili kullanıcılarına iletmek için Socket.IO üzerinde tenant bazlı oda (room) yapısı ve JWT doğrulaması kullanılır.",
      },
      {
        heading: "Redis Pub/Sub ile Yatay Ölçekleme",
        body: "Uygulama birden fazla sunucu örneğinde çalışırken WebSocket olaylarının tüm istemcilere eksiksiz ulaşması için Redis Adapter devreye alınır.",
      },
      {
        heading: "BullMQ ve DLQ Dayanıklılığı",
        body: "Bildirim gönderimi, sipariş eşleştirme veya fiş yazdırma gibi kritik işler asenkron kuyruklara alınır; hata alan işler Dead Letter Queue (DLQ) ile kaybolmadan tekrar işlenir.",
      },
    ],
  },
  {
    id: "teknik-seo-core-web-vitals",
    category: "SEO & Performans",
    date: "2026-11-24",
    dateLabel: "24 Kas 2026",
    readTime: "5 dk okuma",
    title: "Google'da Üst Sıralar İçin Teknik SEO ve Core Web Vitals Rehberi",
    excerpt:
      "LCP, INP ve CLS metrikleri ne anlama gelir? Sitenizin hız skorunu 95+ seviyesine taşımak için hemen uygulayabileceğiniz pratik adımlar.",
    sections: [
      {
        heading: "Görsel Optimizasyonu ve Modern Formatlar",
        body: "Büyük boyutlu PNG/JPG dosyaları LCP (Largest Contentful Paint) süresini en çok uzatan etkendir. WebP/AVIF formatları ve doğru boyutlandırma ile açılış süresi yarıya iner.",
      },
      {
        heading: "Font ve Layout Kayması (CLS) Kontrolü",
        body: "Görsellere sabit aspect-ratio vermek ve web fontlarını preload etmek, sayfa yüklenirken elemanların zıplamasını (CLS) engeller.",
      },
      {
        heading: "Semantik HTML ve Yapısal Veriler",
        body: "Arama motorlarının sayfanızı doğru anlaması için temiz semantik etiketler, açıklayıcı alt metinler ve düzenli içerik üretimi uzun vadede en güçlü organik trafik kaynağıdır.",
      },
    ],
  },
];

