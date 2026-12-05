
import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import { ProjectView } from "@/components/ProjectView";

export function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const p = projects.find((x) => x.slug === slug);

  if (!p) {
    notFound();
  }

  return <ProjectView p={p} />;
}
