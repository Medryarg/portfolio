"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { personal } from "@/data/personal";

const ease = [0.22, 1, 0.36, 1] as const;

function Float({ className, delay = 0, children }: { className: string; delay?: number; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={`absolute ${className}`}
      animate={reduce ? undefined : { y: [0, -18, 0], rotate: [0, 6, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const { hero } = personal;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pb-24 pt-32">
      <div className="grid-lines absolute inset-0" aria-hidden />
      <motion.div aria-hidden className="absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-electric/20 blur-[140px]"
        animate={reduce ? undefined : { x: [0, 60, 0], y: [0, 40, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-midnight blur-[120px]"
        animate={reduce ? undefined : { x: [0, -50, 0] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} />

      <Float className="right-[8%] top-28 hidden h-24 w-24 rounded-full border border-electric/40 lg:block" delay={0}><span /></Float>
      <Float className="bottom-32 left-[46%] hidden h-14 w-14 rotate-12 border border-white/20 lg:block" delay={1.5}><span /></Float>
      <Float className="right-[34%] top-40 hidden lg:block" delay={3}>
        <svg width="46" height="40" viewBox="0 0 46 40" fill="none"><path d="M23 2 44 38H2L23 2Z" stroke="#4F8CFF" strokeOpacity=".6" strokeWidth="1.5" /></svg>
      </Float>

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }} className="eyebrow">
            {personal.name} · {personal.tagline}
          </motion.p>

          <h1 className="mt-6 font-display text-[clamp(2.8rem,8.5vw,7rem)] font-semibold leading-[0.98] tracking-tight">
            {hero.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 1 ? "text-electric" : ""}`}
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.9 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.8, ease }}>
            <p className="mt-8 max-w-xl text-xl text-soft/90">{hero.sub}</p>
            <p className="mt-4 max-w-xl text-muted">{hero.description}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="#work" className="btn btn-primary">{hero.primaryCta} <ArrowDownRight size={16} aria-hidden /></Link>
              <Link href="#contact" className="btn btn-ghost">{hero.secondaryCta} <ArrowUpRight size={16} aria-hidden /></Link>
            </div>
          </motion.div>
        </div>

        <motion.div initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 1, ease }} className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-6 animate-spin-slow rounded-[2.5rem] border border-dashed border-electric/25" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-midnight to-navy">
            {personal.photo ? (
              <Image src={personal.photo} alt={`Portrait of ${personal.name}`} fill priority sizes="(min-width:1024px) 400px, 80vw" className="object-cover object-top" />
            ) : (
              <div className="grid h-full w-full place-items-center" role="img" aria-label="Profile photo placeholder">
                <span className="font-display text-8xl font-semibold text-white/10">{personal.initials}</span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-5">
              <p className="font-display text-sm text-muted">Malinau, Indonesia</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 overflow-hidden border-t border-white/10 bg-navy/60 py-4 backdrop-blur" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-sm uppercase tracking-[0.2em] text-muted">
          {[...hero.disciplines, ...hero.disciplines].map((d, i) => (
            <span key={i} className="flex items-center gap-10">{d}<span className="text-electric">✦</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
