import { ButtonLink } from "@/components/button-link";
import { CallToAction } from "@/components/call-to-action";
import { PageIntro } from "@/components/page-intro";
import { getContent, type Locale } from "@/content";

export function ServicesView({ locale }: { locale: Locale }) {
  const { services } = getContent(locale);

  return (
    <>
      <PageIntro title={services.title} lead={services.lead} />
      <div>
        {services.items.map((service) => (
          <section
            key={service.id}
            id={service.id}
            className="scroll-mt-18 border-t border-line"
          >
            <div className="shell grid gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
              <div>
                <h2 className="display text-[clamp(1.9rem,4vw,3.25rem)]">
                  {service.name}
                </h2>
                <p className="mt-5 max-w-lg text-xl leading-relaxed">
                  {service.summary}
                </p>
                {service.demo && (
                  <div className="mt-6">
                    <ButtonLink href={service.demo.href}>
                      {service.demo.label}
                    </ButtonLink>
                  </div>
                )}
              </div>
              <div className="space-y-9">
                <div>
                  <h3 className="font-semibold">{services.fitTitle}</h3>
                  <p className="mt-2 leading-relaxed text-mist">{service.fit}</p>
                </div>
                <div>
                  <h3 className="font-semibold">{services.includesTitle}</h3>
                  <ul className="mt-3">
                    {service.includes.map((item) => (
                      <li key={item} className="border-t border-line py-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
      <CallToAction locale={locale} />
    </>
  );
}
