import Link from "next/link";
import { site } from "@/config/site";
import { getContent, localePath, type Locale } from "@/content";

export function SiteFooter({ locale }: { locale: Locale }) {
  const { nav, footer, ui } = getContent(locale);
  const { email, phone, location } = site.contact;
  const linkClass =
    "inline-block py-1.5 transition-colors hover:text-accent";

  return (
    <footer className="border-t border-line">
      <div className="shell grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr] md:py-20">
        <div>
          <p className="display text-2xl sm:text-3xl">{site.slogan}</p>
          <p className="mt-5 max-w-sm text-mist">{footer.line}</p>
        </div>
        <nav aria-label={ui.footerNavigation}>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={localePath(locale, item.href)}
                  className={linkClass}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="py-1.5 text-mist">{footer.contactTitle}</h2>
          <ul>
            {email && (
              <li>
                <a href={`mailto:${email}`} className={linkClass}>
                  {email}
                </a>
              </li>
            )}
            {phone && (
              <li>
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className={linkClass}
                >
                  {phone}
                </a>
              </li>
            )}
            {!email && !phone && (
              <li>
                <Link href={localePath(locale, "/contact")} className={linkClass}>
                  {footer.contactFallback}
                </Link>
              </li>
            )}
            <li className="py-1.5">{location}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
