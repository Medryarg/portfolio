"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { projectCategories } from "@/data/types";
import { SectionHeading } from "./SectionHeading";

const filters = ["All", ...projectCategories] as const;

export function Works() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => active === "All" || p.category === active);

  return (
    <section id="work" className="container-x py-28">
      <SectionHeading index="03" label="Selected Works" title="Projects across design, media, and architecture." />

      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={`rounded-full border px-4 py-2 text-sm transition ${active === f ? "border-electric bg-electric text-navy" : "border-white/15 text-muted hover:border-electric hover:text-soft"}`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.ul layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => {
            const n = projects.indexOf(p) + 1;
            return (
              <motion.li key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }}>
                <Link href={`/projects/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10" style={{ background: `linear-gradient(135deg, ${p.accent}55, #17263D 75%)` }}>
                    {p.thumbnail ? (
                      <Image src={p.thumbnail} alt={`${p.title} thumbnail`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
                    ) : (
                      <span aria-hidden className="absolute inset-0 grid place-items-center font-display text-[9rem] font-semibold text-white/10 transition duration-700 group-hover:scale-110">{String(n).padStart(2, "0")}</span>
                    )}
                    <span className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-soft text-navy opacity-0 transition duration-300 group-hover:opacity-100" aria-hidden>
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-electric">{p.category}</p>
                      <h3 className="mt-2 font-display text-2xl font-semibold transition group-hover:text-electric">{p.title}</h3>
                      <p className="mt-2 max-w-md text-muted">{p.description}</p>
                    </div>
                    <span className="shrink-0 font-display text-sm text-muted">{p.year}</span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm text-soft">View Project <ArrowUpRight size={14} aria-hidden /></span>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
