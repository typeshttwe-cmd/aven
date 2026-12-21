import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { CallToAction } from "@/components/call-to-action";
import { DemoBadge } from "@/components/demo-badge";
import { getContent, localePath, type Dictionary, type Locale } from "@/content";

type ProjectViewProps = {
  locale: Locale;
  project: Dictionary["portfolio"]["projects"][number];
};

export function ProjectView({ locale, project }: ProjectViewProps) {
  const { portfolio, ui } = getContent(locale);
  const { projects } = portfolio;
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <article className="shell pb-20 pt-14 sm:pt-20 md:pb-28">
        <DemoBadge>{ui.demoLabel}</DemoBadge>
        <h1 className="display mt-6 text-[clamp(2.4rem,7vw,6rem)]">
          {project.name}
        </h1>
        <div className="mt-6 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <p className="text-xl">{project.kind}</p>
            <p className="mt-3 leading-relaxed text-mist">{portfolio.notice}</p>
          </div>
          <ButtonLink href={project.demoHref}>{portfolio.openDemo}</ButtonLink>
        </div>
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1440}
          height={900}
          priority
          sizes="(min-width: 1344px) 1232px, 100vw"
          className="mt-12 h-auto w-full bg-panel md:mt-16"
        />
        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-12">
            <section>
              <h2 className="display text-3xl">{portfolio.problemTitle}</h2>
              <p className="mt-4 text-lg leading-relaxed text-mist">
                {project.problem}
              </p>
            </section>
            <section>
              <h2 className="display text-3xl">{portfolio.solutionTitle}</h2>
              <p className="mt-4 text-lg leading-relaxed text-mist">
                {project.solution}
              </p>
            </section>
          </div>
          <div className="space-y-12">
            <section>
              <h2 className="display text-3xl">{portfolio.tryTitle}</h2>
              <ul className="mt-4">
                {project.tryItems.map((item) => (
                  <li key={item} className="border-t border-line py-4 text-lg">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="display text-3xl">{portfolio.realTitle}</h2>
              <ul className="mt-4">
                {project.realItems.map((item) => (
                  <li key={item} className="border-t border-line py-4 text-mist">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-baseline gap-x-4 border-t border-line pt-6">
          <span className="text-mist">{portfolio.nextProject}</span>
          <ButtonLink
            href={localePath(locale, `/portofoliu/${next.slug}`)}
            variant="text"
          >
            {next.name}
          </ButtonLink>
        </div>
      </article>
      <CallToAction locale={locale} />
    </>
  );
}
