import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/content";
import { ButtonLink } from "./button-link";
import { DemoBadge } from "./demo-badge";

type ProjectFeatureProps = {
  project: Dictionary["portfolio"]["projects"][number];
  href: string;
  labels: { demo: string; view: string; open: string };
  headingLevel?: "h2" | "h3";
  priority?: boolean;
};

export function ProjectFeature({
  project,
  href,
  labels,
  headingLevel: Heading = "h3",
  priority = false,
}: ProjectFeatureProps) {
  return (
    <article className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="reveal group block overflow-hidden bg-panel lg:col-span-8"
      >
        <Image
          src={project.image}
          alt=""
          width={1440}
          height={900}
          priority={priority}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      </Link>
      <div className="lg:col-span-4">
        <DemoBadge>{labels.demo}</DemoBadge>
        <Heading className="display mt-5 text-3xl sm:text-4xl">
          {project.name}
        </Heading>
        <p className="mt-2 text-mist">{project.kind}</p>
        <p className="mt-5 text-lg leading-relaxed">{project.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
          <ButtonLink href={project.demoHref}>
            {labels.open}
            <span className="sr-only">: {project.name}</span>
          </ButtonLink>
          <ButtonLink href={href} variant="text">
            {labels.view}
            <span className="sr-only">: {project.name}</span>
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
