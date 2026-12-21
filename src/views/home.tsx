import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { CallToAction } from "@/components/call-to-action";
import { DayStrip } from "@/components/day-strip";
import { ProjectFeature } from "@/components/project-feature";
import { getContent, localePath, type Locale } from "@/content";

export function HomeView({ locale }: { locale: Locale }) {
  const { home, services, portfolio, ui } = getContent(locale);

  return (
    <>
      <section className="shell pb-20 pt-14 sm:pt-20 md:pb-28">
        <h1 className="display max-w-6xl text-[clamp(2.6rem,8.2vw,7.25rem)]">
          {home.titleLines.map((line) => (
            <span key={line} className="block">
              {line}{" "}
            </span>
          ))}
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">
            {home.lead}
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            <ButtonLink href={localePath(locale, "/contact")}>
              {home.primaryAction}
            </ButtonLink>
            <ButtonLink href={localePath(locale, "/portofoliu")} variant="text">
              {home.secondaryAction}
            </ButtonLink>
          </div>
        </div>
        <div className="mt-16 border-t border-line pt-10 md:mt-24">
          <DayStrip content={home.day} />
        </div>
      </section>

      <section className="border-t border-line bg-panel">
        <div className="shell py-20 md:py-28">
          <h2 className="display max-w-3xl text-[clamp(2rem,4.5vw,3.75rem)]">
            {home.servicesTitle}
          </h2>
          <ul className="mt-12 md:mt-16">
            {services.items.map((service) => (
              <li key={service.id} className="border-t border-grey">
                <Link
                  href={`${localePath(locale, "/servicii")}#${service.id}`}
                  className="group grid gap-2 py-7 md:grid-cols-2 md:items-baseline md:gap-12 md:py-9"
                >
                  <h3 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                    {service.name}
                  </h3>
                  <p className="text-lg leading-relaxed text-mist">
                    {service.summary}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-grey pt-6">
            <ButtonLink href={localePath(locale, "/servicii")} variant="text">
              {home.servicesAction}
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <h2 className="display max-w-3xl text-[clamp(2rem,4.5vw,3.75rem)]">
          {home.projectsTitle}
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">
          {home.projectsLead}
        </p>
        <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
          {portfolio.projects.map((project) => (
            <ProjectFeature
              key={project.slug}
              project={project}
              href={localePath(locale, `/portofoliu/${project.slug}`)}
              labels={{
                demo: ui.demoLabel,
                view: portfolio.viewProject,
                open: portfolio.openDemo,
              }}
            />
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-20 md:py-28">
          <h2 className="display text-[clamp(2rem,4.5vw,3.75rem)]">
            {home.processTitle}
          </h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
            {home.process.map((step, index) => (
              <li key={step.title} className="reveal">
                <div className="flex gap-1" aria-hidden="true">
                  {home.process.map((item, position) => (
                    <span
                      key={item.title}
                      className={`h-2 flex-1 ${position <= index ? "bg-accent" : "bg-line"}`}
                    />
                  ))}
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-mist">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CallToAction locale={locale} />
    </>
  );
}
