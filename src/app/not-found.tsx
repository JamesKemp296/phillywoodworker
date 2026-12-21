import type { Metadata } from "next";
import Link from "next/link";
import { RulerRule } from "@/components/RulerRule";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-32 text-center">
      <p className="font-mono text-xs text-clay">404</p>
      <h1 className="mt-3 font-display text-5xl font-medium tracking-tight">
        Nothing on the bench here
      </h1>
      <p className="mt-4 text-lg text-muted">That page doesn&apos;t exist, or it has moved.</p>
      <RulerRule className="mt-10 max-w-xs text-muted/45" />
      <div className="mt-8 flex gap-6 font-mono text-sm">
        <Link href="/" className="text-ink underline decoration-clay underline-offset-4 hover:text-clay">
          Home
        </Link>
        <Link
          href="/portfolio"
          className="text-ink underline decoration-clay underline-offset-4 hover:text-clay"
        >
          Portfolio
        </Link>
      </div>
    </section>
  );
}
