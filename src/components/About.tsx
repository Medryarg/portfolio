import { personal } from "@/data/personal";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const { about } = personal;
  return (
    <section id="about" className="container-x py-28">
      <SectionHeading index="01" label="About" title="Design is how an idea becomes an experience." />
      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6 text-lg leading-relaxed text-soft/85">
          {about.paragraphs.map((p, i) => <Reveal key={i} delay={i * 0.08}><p>{p}</p></Reveal>)}
        </div>
        <Reveal delay={0.1}>
          <dl className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-midnight/30">
            {about.facts.map((f) => (
              <div key={f.label} className="px-6 py-5">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted">{f.label}</dt>
                <dd className="mt-1 font-display text-lg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
