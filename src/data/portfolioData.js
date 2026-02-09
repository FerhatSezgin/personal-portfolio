// Portfolio Data - Buraya kendi bilgilerinizi ekleyebilirsiniz
// Placeholder veriler şu an için kullanılıyor

export const personalInfo = {
  name: "Ferhat Sezgin",
  title: "Full Stack Developer",
  subtitle: "Frontend Developer | React Enthusiast | Open Source Contributor",
  bio: `Merhaba! Ben tutkulu bir yazılım geliştiriciyim. Modern web teknolojileri ile 
        kullanıcı dostu ve performanslı uygulamalar geliştirmeyi seviyorum. 
        Sürekli öğrenmeye ve kendimi geliştirmeye devam ediyorum.`,
  email: "fsezgin4156@gmail.com",
  location: "İstanbul, Türkiye",
  avatar: null, // Profil resmi URL'si
  resumeUrl: "#", // CV linki
};

export const socialLinks = {
  github: "https://github.com/FerhatSezgin",
  linkedin: "https://linkedin.com/in/",
  twitter: "https://twitter.com/",
  instagram: "https://instagram.com/",
};

export const stats = [
  { label: "Yıl Deneyim", value: "2+" },
  { label: "Tamamlanan Proje", value: "10+" },
  { label: "Mutlu Müşteri", value: "10+" },
  { label: "GitHub Stars", value: "20+" },
];

export const skills = {
  frontend: [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "TypeScript", level: 75 },
    { name: "HTML/CSS", level: 95 },
    { name: "Next.js", level: 70 },
    { name: "Tailwind CSS", level: 80 },
  ],
  backend: [
    { name: "Node.js", level: 75 },
    { name: "Express.js", level: 70 },
    { name: "Python", level: 65 },
    { name: "MongoDB", level: 70 },
    { name: "PostgreSQL", level: 60 },
    { name: "REST API", level: 85 },
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "VS Code", level: 95 },
    { name: "Docker", level: 55 },
    { name: "Figma", level: 60 },
    { name: "Linux", level: 65 },
    { name: "Agile/Scrum", level: 70 },
  ],
};

export const projects = [
  {
    id: 1,
    title: "E-Ticaret Platformu",
    description:
      "Modern ve responsive bir e-ticaret web sitesi. React, Node.js ve MongoDB kullanılarak geliştirildi.",
    image: null,
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    githubUrl: "https://github.com/",
    liveUrl: "https://example.com/",
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Drag & drop özellikli, gerçek zamanlı task yönetim uygulaması.",
    image: null,
    technologies: ["React", "Firebase", "Material UI"],
    githubUrl: "https://github.com/",
    liveUrl: "https://example.com/",
    featured: true,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "Hava durumu takip uygulaması. OpenWeather API entegrasyonu ile anlık hava durumu.",
    image: null,
    technologies: ["React", "API", "Chart.js"],
    githubUrl: "https://github.com/",
    liveUrl: null,
    featured: false,
  },
  {
    id: 4,
    title: "Blog Platform",
    description:
      "Full-stack blog platformu. Markdown desteği ve yorum sistemi.",
    image: null,
    technologies: ["Next.js", "PostgreSQL", "Prisma"],
    githubUrl: "https://github.com/",
    liveUrl: "https://example.com/",
    featured: true,
  },
];

export const experiences = [
  {
    id: 1,
    company: "Tech Şirketi",
    position: "Frontend Developer",
    duration: "2024 - Günümüz",
    description:
      "React ile modern web uygulamaları geliştirme. Ekip içi code review ve mentörlük.",
    technologies: ["React", "TypeScript", "Redux"],
  },
  {
    id: 2,
    company: "Startup",
    position: "Junior Developer",
    duration: "2023 - 2024",
    description: "Full-stack geliştirme. Yeni özellikler ekleme ve bug fix.",
    technologies: ["JavaScript", "Node.js", "MongoDB"],
  },
  {
    id: 3,
    company: "Freelance",
    position: "Web Developer",
    duration: "2022 - 2023",
    description:
      "Çeşitli müşteriler için web siteleri ve uygulamalar geliştirme.",
    technologies: ["HTML", "CSS", "JavaScript", "WordPress"],
  },
];

export const navLinks = [
  { name: "Ana Sayfa", href: "#home" },
  { name: "Hakkımda", href: "#about" },
  { name: "Yetenekler", href: "#skills" },
  { name: "Projeler", href: "#projects" },
  { name: "Deneyim", href: "#experience" },
  { name: "İletişim", href: "#contact" },
];
