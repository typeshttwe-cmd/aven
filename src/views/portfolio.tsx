import { CallToAction } from "@/components/call-to-action";
import { PageIntro } from "@/components/page-intro";
import { ProjectFeature } from "@/components/project-feature";
import { getContent, localePath, type Locale } from "@/content";

export function PortfolioView({ locale }: { locale: Locale }) {
  const { portfolio, ui } = getContent(locale);

  return (
    <>
      <PageIntro title={portfolio.title} lead={portfolio.lead} />
      <div className="shell space-y-20 pb-20 md:space-y-28 md:pb-28">
        {portfolio.projects.map((project, index) => (
          <ProjectFeature
            key={project.slug}
            project={project}
            href={localePath(locale, `/portofoliu/${project.slug}`)}
            labels={{
              demo: ui.demoLabel,
              view: portfolio.viewProject,
              open: portfolio.openDemo,
            }}
            headingLevel="h2"
            priority={index === 0}
          />
        ))}
      </div>
      <CallToAction locale={locale} />
    </>
  );
}
