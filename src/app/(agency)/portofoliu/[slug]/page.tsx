import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultLocale, getContent } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { ProjectView } from "@/views/project";

type ProjectPageProps = { params: Promise<{ slug: string }> };

const { projects } = getContent().portfolio;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return pageMetadata(
    `${project.name}, ${getContent().ui.demoLabel.toLowerCase()}`,
    project.summary,
    `/portofoliu/${slug}`,
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <ProjectView locale={defaultLocale} project={project} />;
}
