import { notFound } from "next/navigation";
import {
  Faq,
  Picture,
  ProjectFrame,
  StudioFrame,
} from "@/components/studio/Studio";
import { pageMeta, projects } from "@/lib/studio";
type Route = { params: { slug: string } };
function findProject(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return project;
}
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export function generateMetadata({ params }: Route) {
  const p = findProject(params.slug);
  return pageMeta(
    p.name + " | MakeMySites client work",
    p.summary,
    "/work/" + p.slug,
  );
}
export default function WorkPage({ params }: Route) {
  const p = findProject(params.slug);
  const other = projects.find((q) => q.slug !== p.slug)!;
  return (
    <StudioFrame kind="case-page">
      <main id="main-content" className={"case " + p.theme}>
        <section className="wrap">
          <a className="back" href="/#work">
            Back to client work
          </a>
          <div className="case-head">
            <div>
              <h1>
                {p.name}
                <span className="dot">.</span>
              </h1>
              <p className="case-sector">{p.sector}</p>
            </div>
            <div>
              <p>{p.summary}</p>
              <a className="text-link" href={p.live}>
                Visit {p.name}
              </a>
            </div>
          </div>
          <figure className="case-mount">
            <ProjectFrame
              project={p}
              sizes="(max-width:1200px) 85vw,960px"
              eager
            />
          </figure>
          <a className="text-link full-screenshot" href={p.mobileImage}>
            Open full mobile screenshot
          </a>
        </section>
        <section className="wrap case-story">
          <div>
            <h2>{p.decision}</h2>
            <p>{p.story}</p>
          </div>
          <div className="case-steps">
            <h3 className="journey-title">Try it on {p.name}</h3>
            <ol>
              {p.steps.map(([title, body]) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
            <a className="button outline-btn" href={p.task}>
              {p.taskName}
            </a>
          </div>
        </section>
        <div className="wrap case-end">
          {p.slug === "victor-mobility" && (
            <figure className="detail-shot">
              <Picture
                name="victor-fleet"
                alt="Vehicle categories and vehicle cards on the Victor India fleet page."
                sizes="(max-width:1300px) 90vw,1150px"
              />
              <figcaption>
                Vehicle categories appear above the fleet, before a visitor
                opens a model.
              </figcaption>
            </figure>
          )}
          <Faq question="Design notes">{p.notes}</Faq>
          <div className="next-case">
            <a className="text-link" href={"/work/" + other.slug}>
              Explore {other.name}
            </a>
            <a className="text-link" href="/brief">
              Plan my website
            </a>
          </div>
        </div>
      </main>
    </StudioFrame>
  );
}
