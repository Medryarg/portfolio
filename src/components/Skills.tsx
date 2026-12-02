import { skills } from "@/data/skills";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="container-x py-28">
      <SectionHeading index="05" label="Skills & Tools" title="The tools I reach for." />
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((g, i) => (
          <Reveal key={g.category} delay={i * 0.06}>
            <div className="h-full rounded-3xl border border-white/10 bg-midnight/30 p-8">
              <h3 className="font-display text-sm uppercase tracking-[0.2em] text-electric">{g.category}</h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-white/15 px-4 py-2 text-sm transition hover:border-electric hover:text-electric">{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
