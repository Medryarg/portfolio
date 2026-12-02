import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center gap-6 pt-24">
      <p className="eyebrow">Error 404</p>
      <h1 className="font-display text-6xl font-semibold leading-none sm:text-8xl">Page not found.</h1>
      <p className="max-w-md text-muted">The page you are looking for has moved, or never existed. Let&apos;s get you back to the work.</p>
      <Link href="/" className="btn btn-primary"><ArrowLeft size={16} aria-hidden /> Back to home</Link>
    </section>
  );
}
