export const landingCopy = {
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      skills: 'Keahlian',
      projects: 'Karya',
      experience: 'Jejak',
      contact: 'Hubungi',
      menuTitle: 'Navigasi',
      language: 'Bahasa',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
    },
    hero: {
      summary:
        'Fokus pada pembangunan aplikasi web modern end-to-end dan dukungan operasional infrastruktur TI yang stabil.',
      primary: 'Eksplorasi Karya',
      secondary: 'Ngobrol Yuk',
      roleDev: 'Full Stack Developer',
      roleOps: 'IT Operations',
    },
    about: {
      kicker: 'Profil Profesional',
      title: 'Tentang',
      subtitle:
        'Ringkasan profil, fokus karier, serta organisasi dan perusahaan yang pernah menjadi bagian dari perjalanan profesional saya.',
    },
    skills: {
      kicker: 'Kemampuan Utama',
      title: 'Keahlian Teknis',
      subtitle:
        'Kompetensi yang saya gunakan untuk mengembangkan produk digital dan menjaga operasional TI tetap efisien.',
    },
    projects: {
      kicker: 'Sorotan Portofolio',
      title: 'Proyek Unggulan',
      subtitle:
        'Pilihan proyek yang merepresentasikan pendekatan saya dalam membangun solusi web yang fungsional dan terukur.',
      repo: 'Repo',
      demo: 'Demo',
      imageUnavailable: 'Image Unavailable',
    },
    experience: {
      kicker: 'Perjalanan Karier',
      title: 'Pengalaman Profesional',
      subtitle:
        'Rekam jejak pengalaman profesional, pelatihan intensif, dan kontribusi yang relevan.',
      previewCertificate: 'Preview Sertifikat',
    },
    contact: {
      kicker: 'Kontak',
      title: 'Mari Kolaborasi',
      subtitle:
        'Jika Anda membutuhkan partner untuk pengembangan web atau dukungan operasional TI, saya siap berdiskusi.',
      namePlaceholder: 'Nama lengkap',
      emailPlaceholder: 'Alamat email',
      messagePlaceholder: 'Ceritakan ide atau kebutuhan proyek Anda...',
      submit: 'Kirim Pesan',
      safeNote: 'Data Anda aman • Respon maksimal 1x24 jam',
      missingFields: 'Harap isi nama dan email terlebih dahulu.',
      success: (name) => `Terima kasih ${name}. Pesan Anda telah terkirim dan akan saya tindak lanjuti secepatnya.`,
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Journey',
      contact: 'Contact',
      menuTitle: 'Navigation',
      language: 'Language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      summary:
        'Focused on building modern end-to-end web applications and supporting stable IT infrastructure operations.',
      primary: 'Explore Work',
      secondary: 'Let’s Talk',
      roleDev: 'Full Stack Developer',
      roleOps: 'IT Operations',
    },
    about: {
      kicker: 'Professional Profile',
      title: 'About',
      subtitle:
        'A concise overview of my profile, career focus, and the organizations and companies that shaped my professional journey.',
    },
    skills: {
      kicker: 'Core Competencies',
      title: 'Technical Skills',
      subtitle:
        'The competencies I use to build digital products and keep IT operations efficient.',
    },
    projects: {
      kicker: 'Portfolio Highlights',
      title: 'Featured Projects',
      subtitle:
        'A selection of projects that reflects my approach to building functional and measurable web solutions.',
      repo: 'Repo',
      demo: 'Demo',
      imageUnavailable: 'Image Unavailable',
    },
    experience: {
      kicker: 'Career Journey',
      title: 'Professional Experience',
      subtitle:
        'A record of professional experience, intensive training, and relevant contributions.',
      previewCertificate: 'Preview Certificate',
    },
    contact: {
      kicker: 'Contact',
      title: 'Let’s Collaborate',
      subtitle:
        'If you need a partner for web development or IT operations support, I’m ready to talk.',
      namePlaceholder: 'Full name',
      emailPlaceholder: 'Email address',
      messagePlaceholder: 'Tell me about your idea or project needs...',
      submit: 'Send Message',
      safeNote: 'Your data is safe • Response within 24 hours',
      missingFields: 'Please fill in your name and email first.',
      success: (name) => `Thank you ${name}. Your message has been sent and I will follow up as soon as possible.`,
    },
  },
};

export function getLandingCopy(lang = 'id') {
  return landingCopy[lang] || landingCopy.id;
}