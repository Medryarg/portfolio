import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const steps = [
  { title: "Discover", text: "Memahami tujuan, audiens, dan konteks proyek lewat diskusi dan riset singkat." },
  { title: "Define", text: "Merumuskan masalah, ruang lingkup, dan arah kreatif yang akan dijalankan." },
  { title: "Design", text: "Eksplorasi visual, wireframe, dan prototipe, lalu disempurnakan lewat umpan balik." },
  { title: "Deliver", text: "Menyerahkan aset akhir yang rapi, siap pakai, dan siap dikembangkan developer." }
];

export function Process() {
  return (
    <section id="process" className="container-x py-28">
      <SectionHeading index="06" label="Process" title="A clear path from first idea to final delivery." />
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.08} className="h-full rounded-3xl border border-white/10 bg-midnight/30 p-7 transition hover:border-electric/60">
              <span className="font-display text-sm text-electric">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 font-display text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-muted">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
