import { experience } from "@/data/experience";
import { formatRange } from "@/lib/format";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="container-x py-28">
      <SectionHeading index="04" label="Professional Experience" title="A career built across industries." />
      <ol className="relative ml-2 border-l border-white/10">
        {experience.map((e, i) => (
          <li key={e.id} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
            <span aria-hidden className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-navy ${e.end === null ? "bg-electric shadow-[0_0_0_6px_rgba(79,140,255,.18)]" : "bg-muted"}`} />
            <Reveal delay={i * 0.04}>
              <div className="grid gap-4 md:grid-cols-[240px_1fr] md:gap-10">
                <div>
                  <p className="font-display text-sm text-electric">{formatRange(e.start, e.end)}</p>
                  <p className="mt-1 text-sm text-muted">{[e.employment, e.location].filter(Boolean).join(" · ")}</p>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold">{e.role}</h3>
                  <p className="mt-1 text-soft/80">{e.company}</p>
                  <p className="mt-4 max-w-2xl text-muted">{e.description}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
