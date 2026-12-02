"use client";
import type { MouseEvent } from "react";
import { Building2, Camera, Code2, LayoutDashboard, Palette, type LucideIcon } from "lucide-react";
import { personal } from "@/data/personal";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<string, LucideIcon> = { layout: LayoutDashboard, palette: Palette, camera: Camera, building: Building2, code: Code2 };

function track(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export function Expertise() {
  return (
    <section id="expertise" className="container-x py-28">
      <SectionHeading index="02" label="Expertise" title="Five disciplines, one connected practice." />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {personal.expertise.map((e, i) => {
          const Icon = icons[e.icon] ?? Code2;
          return (
            <li key={e.title} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <Reveal delay={i * 0.06} className="h-full">
                <article onMouseMove={track} className="spotlight group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-midnight/30 p-8 transition duration-300 hover:border-electric/40">
                  <div className="flex items-start justify-between">
                    <Icon className="text-electric" size={28} strokeWidth={1.5} aria-hidden />
                    <span className="font-display text-sm text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="mt-12 font-display text-2xl font-semibold">{e.title}</h3>
                  <p className="mt-3 text-muted">{e.text}</p>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
