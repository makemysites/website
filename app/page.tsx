import {
  Faq,
  Picture,
  ProjectFrame,
  StudioFrame,
} from "@/components/studio/Studio";
import { ArrowRight } from "lucide-react";
import { contact, projects } from "@/lib/studio";
const questions = [
  [
    "I’m starting from zero. What should I send?",
    "Your business name, what you offer and the action you want customers to take. I’ll help you choose the pages and content.",
  ],
  [
    "Can you take over my site or an AI-built prototype?",
    "Yes. Send a link or a preview. I’ll look at what is reusable, what needs work and what it will take to launch before I quote.",
  ],
  [
    "What will the project cost?",
    "I’ll quote the pages and features we agree on. You’ll see the build price separately from the ongoing cost of your web address, hosting and any support you choose.",
  ],
  [
    "Who owns the site after launch?",
    "We agree on ownership, source files and account access before work starts. At handover you’ll know where the site lives, which accounts you control and how to make edits.",
  ],
];
export default function Home() {
  return (
    <StudioFrame kind="home-page">
      <main id="main-content">
        <section className="wrap hero">
          <div className="hero-copy">
            <h1>
              I build websites <span>you can <em>pass on.</em></span>
            </h1>
            <p className="hero-intro">
              I’m Abhinay Kumar, an independent web designer in Hyderabad.
              I can build your first website, redesign the one you have, or
              finish a prototype you’ve started.
            </p>
            <div className="actions">
              <a className="button blue-btn" href={contact}>
                WhatsApp Abhinay
              </a>
              <a className="text-link" href="#work">
                See client work
              </a>
            </div>
          </div>
          <figure className="hero-art">
            <a
              className="machine"
              href="/brief"
              aria-labelledby="planner-link-title"
              aria-describedby="planner-link-description"
            >
              <span className="machine-picture">
                <Picture
                  name="brief-printer"
                  alt=""
                  sizes="(max-width:780px) 34vw,(max-width:1440px) 45vw,640px"
                  eager
                />
              </span>
              <span className="machine-caption">
                <span className="planner-description">
                  <strong id="planner-link-title">Plan your website</strong>
                  <span id="planner-link-description">Two questions. A one-page plan to keep.</span>
                </span>
                <ArrowRight className="planner-arrow" size={22} aria-hidden="true" />
              </span>
            </a>
          </figure>
        </section>
        <section id="work" className="work-section">
          <div className="wrap">
            <div className="section-head">
              <h2>Client work</h2>
            </div>
            <div className="work-grid">
              {projects.map((p) => (
                <article key={p.slug} className={"work-card " + p.theme}>
                  <a href={"/work/" + p.slug} aria-labelledby={"title-" + p.slug} aria-describedby={"job-" + p.slug}>
                    <div className="work-mount">
                      <ProjectFrame
                        project={p}
                        sizes="(max-width:700px) 88vw,44vw"
                      />
                    </div>
                    <div className="work-caption">
                      <div>
                        <p className="kind">{p.sector}</p>
                        <h3 id={"title-" + p.slug}>{p.name}</h3>
                        <p id={"job-" + p.slug}>{p.pitch}</p>
                      </div>
                      <ArrowRight className="work-arrow" size={24} aria-hidden="true" />
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="studio" className="wrap studio">
          <div>
            <h2>You’ll work directly with me.</h2>
            <p className="studio-intro">
              Victor Mobility found me through an introduction. When someone
              asks for your link, I want them to see what you offer and know
              how to reach you.
            </p>
            <p className="signature">Abhinay Kumar</p>
          </div>
          <div className="faq-list" id="faq">
            {questions.map(([q, a]) => (
              <Faq key={q} question={q}>
                {a}
              </Faq>
            ))}
          </div>
        </section>
      </main>
    </StudioFrame>
  );
}
