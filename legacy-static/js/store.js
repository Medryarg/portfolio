// Penyimpanan data portofolio (localStorage). Dipakai oleh index.html dan admin.html.
const KEY = "portfolio:data:v1";

const DEFAULTS = {
  profile: {
    name: "Medry Arnandra Gustianto",
    title: "Full-Stack Developer",
    bio: "Saya membangun produk web yang cepat, rapi, dan mudah dipakai. Ubah teks ini lewat halaman Admin.",
    email: "email@contoh.com",
    location: "Indonesia",
    github: "",
    linkedin: "",
    photo: ""
  },
  skills: [
    { id: "s1", name: "JavaScript", level: 90 },
    { id: "s2", name: "HTML & CSS", level: 85 },
    { id: "s3", name: "Node.js", level: 75 }
  ],
  projects: [
    { id: "p1", title: "Aplikasi Contoh", description: "Deskripsi singkat proyek pertama Anda.", tags: ["JavaScript", "API"], url: "", image: "", featured: true },
    { id: "p2", title: "Dashboard Analitik", description: "Visualisasi data penjualan secara real-time.", tags: ["Chart", "UI"], url: "", image: "", featured: false }
  ],
  experience: [
    { id: "e1", role: "Software Engineer", company: "Perusahaan A", period: "2022 – Sekarang", description: "Mengembangkan fitur utama produk." }
  ]
};

const Store = {
  load() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? { ...structuredClone(DEFAULTS), ...JSON.parse(raw) } : structuredClone(DEFAULTS);
    } catch { return structuredClone(DEFAULTS); }
  },
  save(data) { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} },
  reset() { try { localStorage.removeItem(KEY); } catch {} },
  uid(p = "x") { return p + Math.random().toString(36).slice(2, 9); },
  export(data) { return JSON.stringify(data, null, 2); }
};

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";
