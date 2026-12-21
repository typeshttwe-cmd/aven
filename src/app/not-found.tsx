import { ButtonLink } from "@/components/button-link";
import { SiteShell } from "@/components/site-shell";
import { defaultLocale, getContent } from "@/content";

const { notFound } = getContent();

export const metadata = { title: notFound.title };

export default function NotFound() {
  return (
    <SiteShell locale={defaultLocale}>
      <div className="shell py-24 md:py-36">
        <h1 className="display text-[clamp(2.4rem,7vw,6rem)]">
          {notFound.title}
        </h1>
        <p className="mb-8 mt-6 text-lg text-mist">{notFound.text}</p>
        <ButtonLink href="/">{notFound.action}</ButtonLink>
      </div>
    </SiteShell>
  );
}
