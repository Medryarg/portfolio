import type { SkillGroup } from "./types";

// Sengaja tanpa persentase. Kelompokkan alat per kategori.
export const skills: SkillGroup[] = [
  { category: "Design Tools", items: ["Figma", "Adobe Photoshop", "CorelDRAW", "Adobe Illustrator", "Affinity", "Canva"] },
  { category: "Architecture Tools", items: ["AutoCAD", "SketchUp", "V-Ray"] },
  { category: "Productivity", items: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Notion"] },
  { category: "Digital Media", items: ["Adobe Premiere Pro", "Adobe Lightroom", "Capcut"] }
];
