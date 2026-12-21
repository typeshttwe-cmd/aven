import { getContent, localePath, type Locale } from "@/content";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type SiteShellProps = { locale: Locale; children: React.ReactNode };

export function SiteShell({ locale, children }: SiteShellProps) {
  const { nav, ui } = getContent(locale);

  return (
    <div lang={locale} className="flex min-h-dvh flex-col">
      <a
        href="#continut"
        className="sr-only z-50 bg-accent px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {ui.skipToContent}
      </a>
      <SiteHeader
        homeHref={localePath(locale, "/")}
        nav={nav.map((item) => ({
          ...item,
          href: localePath(locale, item.href),
        }))}
        labels={ui}
      />
      <main id="continut" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
