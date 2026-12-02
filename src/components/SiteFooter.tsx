import { site } from "@/content/site";

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <p>
          © <CopyrightYear /> {site.name} · {site.location}
        </p>
        <ul className="flex gap-6">
          <li>
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-wood">
              {site.email}
            </a>
          </li>
          <li>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-wood"
            >
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
