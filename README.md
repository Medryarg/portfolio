# Medry Arnandra Gustianto — Portfolio

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide.

## Jalankan
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck && npm run build
```

## Edit konten (tanpa menyentuh komponen)
| File | Isi |
|---|---|
| `src/data/personal.ts` | nama, hero, about, expertise, menu, foto profil, URL situs |
| `src/data/experience.ts` | timeline kerja (`start`/`end` format `YYYY-MM`, `end: null` = Present) |
| `src/data/projects.ts` | project & case study (tambah objek baru = project baru) |
| `src/data/skills.ts` | tools per kategori |
| `src/data/contact.ts` | email, LinkedIn, Instagram, lokasi |

Gambar project: taruh di `public/projects/<slug>/`, isi `thumbnail` dan `gallery`.
Foto profil: taruh di `public/`, isi `photo` di `personal.ts`.

## Deploy
Push ke GitHub → import di Vercel. Atur `NEXT_PUBLIC_SITE_URL` jika memakai domain sendiri.
`legacy-static/` adalah versi lama (HTML murni), tidak ikut build.
