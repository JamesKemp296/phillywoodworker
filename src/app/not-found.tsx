import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-32 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-wood">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">Nothing on the bench here</h1>
      <p className="mt-4 text-lg text-muted">That page doesn&apos;t exist, or it has moved.</p>
      <div className="mt-10 flex gap-6 text-sm">
        <Link href="/" className="text-ink underline decoration-wood underline-offset-4">
          Home
        </Link>
        <Link href="/portfolio" className="text-ink underline decoration-wood underline-offset-4">
          Portfolio
        </Link>
      </div>
    </section>
  );
}
