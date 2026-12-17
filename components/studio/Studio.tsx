import type { ReactNode } from "react";
import { contact, email, type Project } from "@/lib/studio";
import { MobileMenu } from "./MobileMenu";
function Brand() {
  return (
    <a className="brand" href="/" aria-label="MakeMySites homepage">
      <span className="logo-fold" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>
        MakeMySites<span className="dot">.</span>
      </span>
    </a>
  );
}
export function Faq({
  question,
  children,
}: {
  question: string;
  children: ReactNode;
}) {
  return (
    <details className="faq">
      <summary>
        {question}
        <i aria-hidden="true" />
      </summary>
      <p>{children}</p>
    </details>
  );
}
const dimensions: Record<string, [number, number, number]> = {
  "brief-printer": [1402, 1122, 700],
  "victor-home": [1509, 728, 720],
  "victor-fleet": [1509, 728, 720],
  "taxccounts-home": [1512, 729, 720],
};
export function Picture({
  name,
  alt,
  sizes,
  eager = false,
}: {
  name: string;
  alt: string;
  sizes: string;
  eager?: boolean;
}) {
  const [width, height, small] = dimensions[name];
  const base = "/press-assets/" + name;
  return (
    <img
      src={base + ".webp"}
      srcSet={
        base + "-small.webp " + small + "w, " + base + ".webp " + width + "w"
      }
      sizes={sizes}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      alt={alt}
    />
  );
}
export function ProjectFrame({
  project,
  sizes,
  eager = false,
}: {
  project: Project;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <div className="project-pair">
      <div className="browser-sheet">
        <Picture name={project.img} alt={project.alt} sizes={sizes} eager={eager} />
      </div>
      <div className="phone-sheet">
        <img
          src={project.mobileImage}
          alt={project.mobileAlt}
          width={project.mobileWidth}
          height={project.mobileHeight}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    </div>
  );
}
export function StudioFrame({
  kind,
  children,
}: {
  kind: string;
  children: ReactNode;
}) {
  const onPlanner = kind === "printer-page";
  return (
    <div className={kind}>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <header>
        <div className="wrap header-row">
          <Brand />
          <nav className="desk-nav" aria-label="Main">
            <a href="/#work">Client work</a>
            <a href="/#studio">How I work</a>
            <a href={onPlanner ? "#main-content" : "/brief"} aria-current={onPlanner ? "page" : undefined}>
              Website planner
            </a>
          </nav>
          <a className="head-contact" href="#contact">
            Get in touch
          </a>
          <MobileMenu onPlanner={onPlanner} />
        </div>
      </header>
      {children}
      <footer id="contact">
        <div className="wrap">
          <div className="footer-main">
            <div>
              <h2>What should your website do?</h2>
            </div>
            <div className="footer-actions">
              <p>
                Tell me what you sell and what you want customers to do next.
                If you already have a site or prototype, send the link too.
              </p>
              <div className="actions">
                <a className="button paper-btn" href={contact}>
                  WhatsApp Abhinay
                </a>
                <a className="text-link" href={"mailto:" + email}>
                  Email Abhinay
                </a>
              </div>
            </div>
          </div>
          <div className="footer-base">
            <Brand />
            <span>Abhinay Kumar · Hyderabad, India</span>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
