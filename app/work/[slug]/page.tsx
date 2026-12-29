import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudioFrame } from "@/components/studio/Studio";
import { Star } from "@/components/studio/Artwork";
import { CaseViewer } from "@/components/studio/Showcase";
import { pageMeta, projects } from "@/lib/studio";
import { Globe } from "lucide-react";
type Route = { params: { slug: string } };
function findProject(slug: string) {
  const project = projects.find((x) => x.slug === slug);
  if (!project) notFound();
  return project;
}
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export function generateMetadata({ params }: Route): Metadata {
  const p = findProject(params.slug);
  return pageMeta(
    p.name + " | MakeMySites client work",
    p.summary,
    "/work/" + p.slug,
  );
}
export default function WorkPage({ params }: Route) {
  const p = findProject(params.slug);
  const other = projects.find((x) => x.slug !== p.slug)!;
  return (
    <StudioFrame kind="case-page">
      <main id="main-content" className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/#work">Selected work</a>
          <span>/</span>
          {p.sector}
        </nav>
        <div className="case-head">
          <h1>{p.name}</h1>
          <div>
            <p>{p.summary}</p>
            <a
              href={p.live}
              className="text-link"
              target="_blank"
              rel="noreferrer"
            >
              <Globe size={17} aria-hidden="true" />
              Visit {p.domain}
            </a>
          </div>
        </div>
        <CaseViewer project={p} />
        <section className="section pair case-story">
          <div>
            <div className="micro">
              <Star />
              The design decision
            </div>
            <h2>{p.decision}</h2>
          </div>
          <div className="case-copy">
            <p>{p.story}</p>
            <p>{p.notes}</p>
          </div>
        </section>
        <section className="task-steps">
          <h2>
            Try it on <em>{p.name}.</em>
          </h2>
          <ol className="process">
            {p.steps.map(([step, info]) => (
              <li key={step}>
                <h3>{step}</h3>
                <p>{info}</p>
              </li>
            ))}
          </ol>
          <a
            className="button blue-btn"
            target="_blank"
            rel="noreferrer"
            href={p.task}
          >
            <Globe size={19} aria-hidden="true" />
            {p.taskName}
          </a>
        </section>
        <div className="next-case">
          <a href={"/work/" + other.slug}>
            <span>Next project</span>
            <strong>{other.name}</strong>
          </a>
          <a className="button outline" href="/brief">
            Plan my website
          </a>
        </div>
      </main>
    </StudioFrame>
  );
}
