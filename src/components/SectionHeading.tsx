import { Reveal } from "./Reveal";

export function SectionHeading({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <Reveal className="mb-14 max-w-3xl">
      <p className="eyebrow">{index} — {label}</p>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.1] sm:text-5xl">{title}</h2>
    </Reveal>
  );
}
