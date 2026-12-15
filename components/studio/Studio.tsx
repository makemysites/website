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
export function Eyeline({ children }: { children: ReactNode }) {
  return (
    <p className="eyeline">
      <span className="hair" aria-hidden="true" />
      {children}
    </p>
  );
}
export function PrinterIcon() {
  return (
    <span className="print-icon" aria-hidden="true">
      <i />
    </span>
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
    <div className="browser-sheet">
      <div className="chrome" aria-hidden="true">
        <i />
        {project.domain}
      </div>
      <Picture
        name={project.img}
        alt={project.alt}
        sizes={sizes}
        eager={eager}
      />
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
            <a href="/#studio">Studio</a>
            <a href="/brief">Brief printer</a>
          </nav>
          <a className="head-contact" href="/#contact">
            Get in touch
          </a>
          <MobileMenu />
        </div>
      </header>
      {children}
      <footer id="contact">
        <div className="wrap">
          <div className="footer-main">
            <div>
              <p className="eyeline">Start a conversation</p>
              <h2>
                Send me what
                <br />
                you <em>have.</em>
              </h2>
            </div>
            <div className="footer-actions">
              <p>
                A business name, an old website or a half-finished prototype is
                enough to start.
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
