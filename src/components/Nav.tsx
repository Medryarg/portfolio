"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { personal } from "@/data/personal";

export function Nav() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-navy/70 backdrop-blur-xl">
      <motion.div className="absolute inset-x-0 bottom-0 h-px origin-left bg-electric" style={{ scaleX: progress }} aria-hidden />
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg font-semibold tracking-wide" aria-label={`${personal.name}, home`} onClick={() => setOpen(false)}>
          {personal.initials}<span className="text-electric">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {personal.navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-muted transition hover:text-soft">{l.label}</Link>
          ))}
        </nav>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/5 bg-navy md:hidden"
          >
            <ul className="container-x flex flex-col py-4">
              {personal.navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block py-3 font-display text-2xl">{l.label}</Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
