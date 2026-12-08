import Link from "next/link";
import { getSections, SITE_NAME } from "@/lib/howtos";

export default function Home() {
  const sections = getSections();

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-16">
        <h1 className="sr-only">{SITE_NAME}</h1>
        <p className="font-serif text-3xl leading-snug sm:text-4xl">
          Korte, praktiske veiledninger for vanlige oppgaver i Atmosphere.
        </p>
      </header>

      <div className="space-y-16">
        {sections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2 className="mb-6 flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-muted" />
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                {section.title}
              </span>
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {section.howtos.map((h) => (
                <li key={h.slug}>
                  <Link
                    href={`/${h.section}/${h.slug}`}
                    className="group block h-full border border-line p-6 transition-colors hover:border-foreground/30"
                  >
                    <span className="block font-serif text-xl leading-snug text-foreground transition-colors group-hover:text-link">
                      {h.title}
                    </span>
                    {h.excerpt && (
                      <span className="mt-3 block text-[0.95rem] leading-relaxed text-muted">
                        {h.excerpt}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
