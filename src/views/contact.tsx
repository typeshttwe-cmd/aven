import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/config/site";
import { getContent, type Locale } from "@/content";

export function ContactView({ locale }: { locale: Locale }) {
  const { contact } = getContent(locale);
  const { email, phone, location } = site.contact;
  const linkClass = "text-xl underline decoration-grey underline-offset-4 hover:decoration-accent";

  return (
    <>
      <PageIntro title={contact.title} lead={contact.lead} />
      <div className="shell grid gap-14 pb-24 lg:grid-cols-[3fr_2fr] lg:gap-24">
        <ContactForm
          content={contact.form}
          deliveryEnabled={Boolean(process.env.CONTACT_WEBHOOK_URL)}
          email={email}
        />
        <section className="border-t border-line pt-6 lg:self-start">
          <h2 className="text-2xl font-semibold tracking-tight">
            {contact.detailsTitle}
          </h2>
          <dl className="mt-6 space-y-5">
            {email && (
              <div>
                <dt className="text-mist">{contact.emailLabel}</dt>
                <dd>
                  <a href={`mailto:${email}`} className={linkClass}>
                    {email}
                  </a>
                </dd>
              </div>
            )}
            {phone && (
              <div>
                <dt className="text-mist">{contact.phoneLabel}</dt>
                <dd>
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    className={linkClass}
                  >
                    {phone}
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt className="text-mist">{contact.locationLabel}</dt>
              <dd className="text-xl">{location}</dd>
            </div>
          </dl>
          {!email && !phone && (
            <p className="mt-6 text-mist">{contact.detailsMissing}</p>
          )}
        </section>
      </div>
    </>
  );
}
