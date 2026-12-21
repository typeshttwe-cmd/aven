import { getContent, localePath, type Locale } from "@/content";
import { ButtonLink } from "./button-link";

export function CallToAction({ locale }: { locale: Locale }) {
  const { callToAction } = getContent(locale);

  return (
    <section className="bg-accent text-ink">
      <div className="shell flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-24">
        <div>
          <h2 className="display max-w-3xl text-[clamp(2.1rem,5.5vw,4.5rem)]">
            {callToAction.title}
          </h2>
          <p className="mt-5 max-w-xl text-lg">{callToAction.text}</p>
        </div>
        <div className="shrink-0">
          <ButtonLink href={localePath(locale, "/contact")} variant="dark">
            {callToAction.action}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
