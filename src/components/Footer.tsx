import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { personal } from "@/data/personal";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-x flex flex-col items-start justify-between gap-6 text-sm text-muted sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
        <p>Designer &amp; A Little About Me</p>
        <Link href="#main" className="inline-flex items-center gap-2 transition hover:text-electric">Back to top <ArrowUp size={14} aria-hidden /></Link>
      </div>
    </footer>
  );
}
