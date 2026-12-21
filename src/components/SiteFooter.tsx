import { RulerRule } from "@/components/RulerRule";
import { site } from "@/content/site";

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-paper">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10 lg:px-10">
        <div className="grid gap-10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-sage">Commissions &amp; questions</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block font-display text-4xl font-medium tracking-tight transition-colors hover:text-ochre sm:text-5xl"
            >
              Get in touch
            </a>
          </div>
          <ul className="space-y-3 font-mono text-sm lg:col-span-5 lg:pt-8 lg:text-right">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="text-sage-light transition-colors hover:text-ochre"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-light transition-colors hover:text-ochre"
              >
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
        <RulerRule className="text-sage/30" />
        <p className="mt-6 font-mono text-xs text-sage">
          © <CopyrightYear /> {site.name} · {site.location}
        </p>
      </div>
    </footer>
  );
}
