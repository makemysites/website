import {
  Eyeline,
  Faq,
  Picture,
  PrinterIcon,
  ProjectFrame,
  StudioFrame,
} from "@/components/studio/Studio";
import { projects } from "@/lib/studio";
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
    "Once we agree on pages and features, I’ll quote the design and build. You’ll also see the domain and hosting renewals and any optional support.",
  ],
  [
    "What happens at handover?",
    "We agree on source files, account access and editing instructions up front. Before launch we try the site on your phone and test the customer enquiry route.",
  ],
];
export default function Home() {
  return (
    <StudioFrame kind="home-page">
      <main id="main-content">
        <section className="wrap hero">
          <div className="hero-copy">
            <Eyeline>Independent web design · Hyderabad</Eyeline>
            <h1>
              <span>“Send me</span>{" "}
              <span>
                your <em>website.</em>”
              </span>
            </h1>
            <p className="hero-intro">
              I’m Abhinay Kumar. I build websites that help your next customer
              choose a service, book a time or get in touch.
            </p>
            <div className="actions">
              <a className="button blue-btn" href="/brief">
                <PrinterIcon />
                Make my brief
              </a>
              <a className="text-link" href="#work">
                See client work
              </a>
            </div>
            <div className="proof-links">
              <span>Sites I’ve built</span>
              <a href="/work/victor-mobility">Victor Mobility</a>
              <b aria-hidden="true">/</b>
              <a href="/work/taxccounts">TAXCCOUNTS</a>
            </div>
          </div>
          <figure className="hero-art">
            <a
              className="machine"
              href="/brief"
              aria-label="Try the website brief printer"
            >
              <span className="machine-picture">
                <Picture
                  name="brief-printer"
                  alt="An orange printer feeds out a paper sketch of a homepage."
                  sizes="(max-width:780px) 94vw,(max-width:1440px) 48vw,640px"
                  eager
                />
              </span>
              <span className="machine-caption">
                <strong>
                  <PrinterIcon />
                  The brief printer
                </strong>
                <span>Press the blue button</span>
              </span>
            </a>
          </figure>
        </section>
        <section id="work" className="work-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <Eyeline>Client work</Eyeline>
                <h2>
                  Two sites, <em>two jobs.</em>
                </h2>
              </div>
              <p>
                A transport buyer needs a vehicle. A business owner needs tax
                advice. Each site starts with a different question.
              </p>
            </div>
            <div className="work-grid">
              {projects.map((p) => (
                <article key={p.slug} className={"work-card " + p.theme}>
                  <a href={"/work/" + p.slug}>
                    <div className="work-mount">
                      <ProjectFrame
                        project={p}
                        sizes="(max-width:700px) 88vw,44vw"
                      />
                    </div>
                    <div className="work-caption">
                      <div>
                        <p className="kind">{p.sector}</p>
                        <h3>{p.name}</h3>
                        <p>{p.pitch}</p>
                      </div>
                      <span className="work-verb">View project</span>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="studio" className="wrap studio">
          <div>
            <Eyeline>Inside the studio</Eyeline>
            <h2>
              You’ll work
              <br />
              directly <em>with me.</em>
            </h2>
            <p className="studio-intro">
              Victor came to me through an introduction. When someone passes
              your name to a new customer, I want your website to make that
              introduction count.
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
