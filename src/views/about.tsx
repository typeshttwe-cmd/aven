import { ButtonLink } from "@/components/button-link";
import { CallToAction } from "@/components/call-to-action";
import { PageIntro } from "@/components/page-intro";
import { getContent, localePath, type Locale } from "@/content";

export function AboutView({ locale }: { locale: Locale }) {
  const { about, home } = getContent(locale);

  return (
    <>
      <PageIntro title={about.title} lead={about.lead} />
      <section className="border-t border-line bg-panel">
        <div className="shell grid gap-8 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
          <h2 className="display text-[clamp(1.9rem,4vw,3.25rem)]">
            {about.honestyTitle}
          </h2>
          <div className="space-y-5 text-lg leading-relaxed">
            {about.honesty.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ButtonLink href={localePath(locale, "/portofoliu")} variant="text">
              {home.secondaryAction}
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="shell py-16 md:py-24">
        <h2 className="display text-[clamp(1.9rem,5vw,4rem)]" lang="en">
          {about.valuesTitle}
        </h2>
        <dl className="mt-12">
          {about.values.map((value) => (
            <div
              key={value.title}
              className="grid gap-2 border-t border-line py-7 lg:grid-cols-2 lg:gap-16"
            >
              <dt className="text-2xl font-semibold tracking-tight" lang="en">
                {value.title}
              </dt>
              <dd className="text-lg leading-relaxed text-mist">{value.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="border-t border-line">
        <div className="shell grid gap-8 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
          <h2 className="display text-[clamp(1.9rem,4vw,3.25rem)]">
            {about.expectTitle}
          </h2>
          <ul>
            {about.expect.map((item) => (
              <li
                key={item}
                className="border-t border-line py-5 text-lg first:border-0 first:pt-0"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction locale={locale} />
    </>
  );
}
