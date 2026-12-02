export const projectCategories = [
  "UI/UX Design",
  "Graphic Design",
  "Branding",
  "Digital Media",
  "Architecture",
  "Creative Projects"
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export interface GalleryImage {
  src: string; // path inside /public, e.g. "/projects/foo/01.jpg"
  alt: string;
}

export interface Project {
  slug: string; // used in the URL: /projects/<slug>
  title: string;
  category: ProjectCategory;
  description: string;
  year: string;
  thumbnail?: string; // path inside /public. Empty = generated placeholder
  accent: string; // CSS color used for the placeholder thumbnail
  role?: string;
  tools?: string[];
  overview: string;
  background: string;
  problem: string;
  approach: string;
  process: { title: string; text: string }[];
  result: string;
  gallery: GalleryImage[]; // empty = placeholder frames
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  employment: string; // Contract, Part-time, ...
  location?: string;
  start: string; // "YYYY-MM"
  end: string | null; // "YYYY-MM" or null = Present
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}
