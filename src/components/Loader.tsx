"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { personal } from "@/data/personal";

// Lightweight intro. Shown once per browser session, never blocks longer than ~1s.
export function Loader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("intro-seen") === "1"; sessionStorage.setItem("intro-seen", "1"); } catch {}
    const t = setTimeout(() => setShow(false), seen ? 0 : 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="loader fixed inset-0 z-[70] grid place-items-center bg-navy"
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          aria-hidden
        >
          <div className="text-center">
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl font-semibold tracking-widest">
              {personal.initials}
            </motion.p>
            <div className="mx-auto mt-5 h-px w-40 overflow-hidden bg-white/10">
              <motion.div className="h-full bg-electric" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 0.9, ease: "easeInOut" }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
