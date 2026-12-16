import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 py-16 text-center"
    >
      <h1 className="[font-family:var(--font-display)] text-4xl font-normal text-[#3E3328]">
        404 · Page Not Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#52463A]">
        The requested folio route does not exist in this static QA build.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-[2px] border border-[#7A5A3E] bg-[#4E3B2B] px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-[#F1ECE2] transition-colors hover:bg-[#3E3328]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Return to QA Dossier</span>
      </Link>
    </main>
  );
}
