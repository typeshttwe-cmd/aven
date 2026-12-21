import Link from "next/link";

export function DemoBar({ projectHref }: { projectHref: string }) {
  return (
    <aside
      aria-label="Despre această demonstrație"
      className="bg-ink text-paper [--focus:var(--color-accent)]"
    >
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 py-1.5 text-sm">
        <p>
          <strong className="text-accent">Demonstrație AVEN.</strong> Afacere
          fictivă, datele rămân în browserul tău.
        </p>
        <Link
          href={projectHref}
          className="py-2 font-semibold underline underline-offset-4"
        >
          Înapoi la proiect
        </Link>
      </div>
    </aside>
  );
}
