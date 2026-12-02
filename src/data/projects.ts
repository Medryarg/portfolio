import type { Project } from "./types";

// PLACEHOLDER. Ganti dengan karya asli: tambah objek baru ke array untuk project baru.
// Taruh gambar di /public/projects/<slug>/ lalu isi thumbnail & gallery.
const lorem = (what: string) => `Describe ${what} here. Replace this placeholder with your real project story.`;

const base = {
  overview: lorem("the project overview"),
  background: lorem("the background and client context"),
  problem: lorem("the problem you set out to solve"),
  approach: lorem("your design approach"),
  process: [
    { title: "Discover", text: lorem("research and discovery") },
    { title: "Define", text: lorem("how you framed the problem") },
    { title: "Design", text: lorem("exploration and iteration") },
    { title: "Deliver", text: lorem("handoff and delivery") }
  ],
  result: lorem("the final result (only verified outcomes)"),
  gallery: []
};

export const projects: Project[] = [
  {
    ...base,
    slug: "pelangi-digital-printing",
    title: "Pelangi Digital Printing — Website UI",
    category: "UI/UX Design",
    description: "Desain halaman depan toko cetak online dengan kalkulator harga dan pemesanan cepat.",
    year: "2026",
    accent: "#4F8CFF",
    role: "UI/UX Designer",
    tools: ["Figma"],
    thumbnail: "/projects/ui-ux-design/1.jpg",
    overview: "Desain antarmuka halaman depan untuk Pelangi Digital Printing, layanan percetakan digital di Malinau, yang memungkinkan pelanggan memesan cetak secara online.",
    background: "Pelangi Digital Printing melayani berbagai kebutuhan cetak: stiker dan label, kartu nama dan undangan, banner, garmen, hingga kemasan. Halaman depan perlu menampilkan seluruh kategori itu dengan jelas.",
    problem: "Pelanggan perlu cepat menemukan produk, memperkirakan harga, dan memesan tanpa harus bertanya satu per satu.",
    approach: "Kalkulator harga ditaruh di atas lipatan layar, di samping pesan utama. Navigasi kategori yang lengkap, pencarian, dan jalur pemesanan lewat web atau WhatsApp melengkapinya.",
    gallery: [{ src: "/projects/ui-ux-design/1.jpg", alt: "Halaman depan Pelangi Digital Printing" }]
  },
  {
    ...base,
    slug: "PORPROV-II-kaltara-2026",
    title: "PORPROV II Kaltara 2026 — Campaign Visuals",
    category: "Graphic Design",
    description: "Rangkaian poster media sosial untuk perhelatan olahraga PORPROV II Kalimantan Utara 2026 di Malinau.",
    year: "2026",
    accent: "#7C5CFF",
    role: "Graphic Designer",
    tools: ["Adobe Photoshop", "CorelDRAW", "Affinity"],
    thumbnail: "/projects/graphic-design/1.jpg",
    overview: "Rangkaian visual media sosial untuk PORPROV II Kaltara 2026 (Malinau, 10–22 November 2026): daftar cabang olahraga, undangan pembukaan, dan ucapan selamat.",
    background: "Konten dibuat untuk akun Pijar Malinau dan keluarga besar PT Pijar Mediatama Group dengan identitas visual resmi acara: logo, maskot kucing, dan motif khas Kalimantan.",
    problem: "Banyak informasi, mulai dari puluhan cabang olahraga sampai jadwal acara, harus tersaji jelas dan tetap meriah.",
    approach: "Palet biru yang konsisten, tipografi tebal untuk judul, dan maskot sebagai karakter yang menyatukan seluruh poster.",
    gallery: [
      { src: "/projects/graphic-design/1.jpg", alt: "Poster daftar cabang olahraga PORPROV II Kaltara" },
      { src: "/projects/graphic-design/2.jpg", alt: "Poster undangan acara pembukaan PORPROV II Kaltara" },
      { src: "/projects/graphic-design/3.jpg", alt: "Poster ucapan selamat dan sukses PORPROV II Kaltara" },
      { src: "/projects/graphic-design/4.jpg", alt: "Poster ucapan dari PT Pijar Mediatama Group dengan mockup website" },
      { src: "/projects/graphic-design/5.jpg", alt: "Poster ucapan selamat dan sukses PORPROV II Kaltara 2026" }
    ]
  },
  { ...base, slug: "branding-project", title: "Branding Project Title", category: "Branding", description: "Short description of a brand identity you developed.", year: "2023", accent: "#2FD3C5", role: "Brand Designer", tools: ["CorelDRAW"] },
  { ...base, slug: "digital-media-project", title: "Digital Media Project Title", category: "Digital Media", description: "Short description of a photo or video production.", year: "2024", accent: "#FF7A59", role: "Photographer / Videographer" },
  { ...base, slug: "architecture-project", title: "Architecture Project Title", category: "Architecture", description: "Short description of a residential or commercial design.", year: "2021", accent: "#F5B942", role: "Architect", tools: ["AutoCAD", "SketchUp"] },
  { ...base, slug: "creative-project", title: "Creative Project Title", category: "Creative Projects", description: "Short description of an experimental or personal project.", year: "2024", accent: "#E85FA8", role: "Creative" }
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
