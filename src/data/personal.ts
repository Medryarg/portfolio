// Informasi personal & teks utama. Edit file ini untuk memperbarui konten situs.
export const personal = {
  name: "Medry Arnandra Gustianto",
  initials: "MAG",
  title: "Creative Designer & Digital Experience Specialist",
  tagline: "Where Design Meets Technology",
  // URL produksi. Atur NEXT_PUBLIC_SITE_URL di Vercel, atau ganti di sini.
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),

  // Foto profil: taruh file di /public (mis. /public/profile.jpg) lalu isi "/profile.jpg".
  // Kosong = placeholder inisial.
  photo: "/profile.jpg" as string,

  hero: {
    headline: ["Designing", "Digital Experiences", "That Matter."],
    sub: "I transform ideas into meaningful digital experiences through design, creativity, and technology.",
    description:
      "Creative designer with 6+ years of experience across digital design, visual communication, architecture, and creative technology.",
    primaryCta: "Explore My Work",
    secondaryCta: "Let's Collaborate",
    disciplines: [
      "UI/UX Design",
      "Graphic Design",
      "Digital Branding",
      "Visual Communication",
      "Photography",
      "Videography",
      "Architectural Design",
      "Digital Product Design"
    ]
  },

  about: {
    paragraphs: [
      "Saya adalah seorang creative professional yang memiliki pengalaman lebih dari 6 tahun dalam mengembangkan solusi visual dan digital di berbagai industri. Perjalanan karier saya dimulai dari dunia desain grafis dan berkembang ke bidang media digital, arsitektur, hingga UI/UX design.",
      "Saya percaya bahwa desain bukan sekadar tentang estetika, tetapi juga tentang bagaimana sebuah ide dapat dikomunikasikan, dipahami, dan memberikan pengalaman yang bermakna bagi pengguna.",
      "Dengan kemampuan beradaptasi yang tinggi dan pengalaman lintas bidang, saya terbiasa menghubungkan kebutuhan visual dengan strategi komunikasi, identitas brand, serta pengembangan produk digital."
    ],
    facts: [
      { label: "Based in", value: "Malinau, North Kalimantan, Indonesia" },
      { label: "Availability", value: "Available for Creative Collaboration" },
      { label: "Working style", value: "Remote Work Experience" },
      { label: "Experience", value: "6+ years across industries" }
    ]
  },

  expertise: [
    { icon: "layout", title: "UI/UX Design", text: "User research, wireframing, prototyping, user flow, interface design, design system, dan usability." },
    { icon: "palette", title: "Graphic Design", text: "Brand identity, visual communication, social media design, advertising materials, packaging, dan promotional design." },
    { icon: "camera", title: "Digital Media", text: "Photography, videography, video editing, motion graphics, dan digital content production." },
    { icon: "building", title: "Architectural Design", text: "Architectural visualization, spatial planning, residential design, commercial design, dan technical drawing." },
    { icon: "code", title: "Creative Technology", text: "Digital product development, website design, creative workflow, dan kolaborasi dengan developer." }
  ],

  navLinks: [
    { label: "About", href: "/#about" },
    { label: "Expertise", href: "/#expertise" },
    { label: "Work", href: "/#work" },
    { label: "Experience", href: "/#experience" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" }
  ]
} as const;
