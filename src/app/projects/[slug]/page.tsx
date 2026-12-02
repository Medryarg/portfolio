import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { Reveal } from "@/components/Reveal";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return { title: p.title, description: p.description, openGraph: { title: p.title, description: p.description } };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t border-white/10 py-10 md:grid-cols-[220px_1fr] md:gap-12">
      <h2 className="eyebrow">{label}</h2>
      <div className="max-w-2xl text-lg leading-relaxed text-soft/85">{children}</div>
    </Reveal>
  );
}

export default function ProjectPage({ params }: Params) {
  const p = getProject(params.slug);
  if (!p) notFound();

  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];
  const frames = p.gallery.length ? p.gallery : [null, null, null, null];

  return (
    <article className="container-x pb-24 pt-32">
      <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-electric">
        <ArrowLeft size={16} aria-hidden /> All work
      </Link>

      <header className="mt-10">
        <p className="eyebrow">{p.category} · {p.year}</p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl font-semibold leading-[1.05] sm:text-7xl">{p.title}</h1>
        <p className="mt-6 max-w-2xl text-xl text-muted">{p.description}</p>
        <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-4 text-sm">
          {p.role && <div><dt className="text-muted">Role</dt><dd className="mt-1">{p.role}</dd></div>}
          <div><dt className="text-muted">Year</dt><dd className="mt-1">{p.year}</dd></div>
          {p.tools && <div><dt className="text-muted">Tools</dt><dd className="mt-1">{p.tools.join(", ")}</dd></div>}
        </dl>
      </header>

      <div className="relative mt-14 aspect-[16/9] overflow-hidden rounded-3xl border border-white/10" style={{ background: `linear-gradient(135deg, ${p.accent}55, #17263D 70%)` }}>
        {p.thumbnail ? <Image src={p.thumbnail} alt={`${p.title} cover`} fill priority sizes="100vw" className="object-cover" /> : (
          <span className="absolute inset-0 grid place-items-center font-display text-[18vw] font-semibold text-white/10">{String(i + 1).padStart(2, "0")}</span>
        )}
      </div>

      <div className="mt-16">
        <Block label="Project overview">{p.overview}</Block>
        <Block label="Background">{p.background}</Block>
        <Block label="Problem statement">{p.problem}</Block>
        <Block label="Design approach">{p.approach}</Block>
        <Block label="Creative process">
          <ol className="space-y-6">
            {p.process.map((s, n) => (
              <li key={s.title} className="flex gap-5">
                <span className="font-display text-electric">{String(n + 1).padStart(2, "0")}</span>
                <div><h3 className="font-display text-xl text-soft">{s.title}</h3><p className="mt-1 text-soft/75">{s.text}</p></div>
              </li>
            ))}
          </ol>
        </Block>
        <Block label="Final result">{p.result}</Block>
      </div>

      <section aria-labelledby="gallery" className="mt-10 border-t border-white/10 pt-10">
        <h2 id="gallery" className="eyebrow">Project gallery</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {frames.map((g, n) => (
            <div key={n} className={`relative ${p.category === "Graphic Design" ? "aspect-[4/5]" : "aspect-[4/3]"} overflow-hidden rounded-2xl border border-white/10 bg-midnight/60`}>
              {g ? <Image src={g.src} alt={g.alt} fill sizes="(min-width:640px) 50vw, 100vw" className="object-cover" /> : (
                <span className="absolute inset-0 grid place-items-center text-sm text-muted">Gallery image {n + 1}</span>
              )}
            </div>
          ))}
        </div>
      </section>

      <Link href={`/projects/${next.slug}`} className="group mt-24 flex items-end justify-between gap-6 border-t border-white/10 pt-10">
        <div><p className="text-sm text-muted">Next project</p><p className="mt-2 font-display text-3xl sm:text-5xl">{next.title}</p></div>
        <ArrowUpRight className="shrink-0 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-electric" size={40} aria-hidden />
      </Link>
    </article>
  );
}
