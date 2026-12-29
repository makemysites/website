import type { ReactNode } from "react";
import { contact, email } from "@/lib/studio";
import { Brand, ChatIcon, Star, WhatsApp } from "./Artwork";
import { MobileMenu } from "./MobileMenu";
import { Mail } from "lucide-react";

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
      <div>{children}</div>
    </details>
  );
}
export function StudioFrame({
  children,
  kind,
}: {
  children: ReactNode;
  kind: string;
}) {
  const onPlanner = kind === "printer-page";
  return (
    <div className={kind}>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <header className="wrap bar">
        <Brand />
        <nav aria-label="Main" className="desk-nav">
          <a href="/#work">Work</a>
          <a href="/#services">Services</a>
          <a href="/#studio">About</a>
          <a
            href={onPlanner ? "#main-content" : "/brief"}
            aria-current={onPlanner ? "page" : undefined}
          >
            Website planner
          </a>
        </nav>
        <a className="button head-contact" href="#contact">
          <ChatIcon />
          Let’s talk
        </a>
        <MobileMenu onPlanner={onPlanner} />
      </header>
      {children}
      <footer id="contact">
        <div className="wrap">
          <div className="footer-main">
            <div>
              <div className="micro">
                <Star />
                Get in touch
              </div>
              <h2>
                Let’s <em>talk.</em>
              </h2>
            </div>
            <div className="reach">
              <p>
                Tell me about your business and what you’d like your website to
                do. If you have a link, send it along.
              </p>
              <div className="actions">
                <a className="button light" href={contact}>
                  <WhatsApp />
                  WhatsApp Abhinay
                </a>
                <a className="button outline" href={"mailto:" + email}>
                  <Mail size={19} aria-hidden="true" />
                  Email me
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
