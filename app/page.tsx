import { Faq, StudioFrame } from "@/components/studio/Studio";
import { Star, Picture, WhatsApp } from "@/components/studio/Artwork";
import { Computer, Work } from "@/components/studio/Showcase";
import { contact } from "@/lib/studio";
import { Printer } from "lucide-react";

const services = [
  {
    key: "first",
    title: "Your first website",
    body: "I help you choose the pages, organise your content and build a fast site around the action you want people to take, from booking a visit to requesting a quote.",
  },
  {
    key: "redesign",
    title: "Website redesign",
    body: "I start with a task customers struggle with. We keep the content and links that work, then redesign the confusing parts and test them on phones and desktops.",
  },
  {
    key: "existing",
    title: "Finishing a prototype",
    body: "Have a half-built website or an AI-generated draft? I review what you have, fix broken layouts, connect the forms and prepare the site for launch.",
  },
];
const questions = [
  [
    "What will my website cost?",
    "Send me a description of your business and the features you need. I’ll quote the build separately from recurring costs like the domain, hosting and any ongoing support.",
  ],
  [
    "How long will it take?",
    "That depends on the pages, features and content you already have. Share your launch date and I’ll outline what can be ready in time before we start.",
  ],
  [
    "What if I don’t have any content?",
    "Start with the questions your customers ask you most often. We can turn those into a page outline together and decide which photos and examples would help.",
  ],
  [
    "Can I keep my current domain?",
    "Usually, yes. I’ll check where the domain is registered, how your email is set up and which links need to stay working before we switch anything over.",
  ],
  [
    "Who owns the site after launch?",
    "We agree on source files, account access and ownership in the proposal. At handover I’ll show you where the site lives and how to update it.",
  ],
  [
    "Can you help with updates?",
    "Tell me what changes regularly. I’ll explain which edits you can make yourself and quote ongoing maintenance separately if you need it.",
  ],
];

export default function Home() {
  return (
    <StudioFrame kind="home-page">
      <main id="main-content">
        <section className="hero wrap">
          <div className="hero-copy">
            <div className="micro">
              <Star />
              Independent web studio
            </div>
            <h1>
              Websites that
              <br />
              mean <em>business.</em>
            </h1>
            <p>
              I’m Abhinay Kumar, a web designer and developer in Hyderabad. I
              build sites that help customers choose a service, book a call or
              ask for a quote.
            </p>
            <div className="actions">
              <a
                className="button blue-btn"
                href={contact}
                aria-label="Start a project on WhatsApp"
              >
                <WhatsApp />
                Start a project
              </a>
              <a className="button outline" href="#work">
                View my work
              </a>
            </div>
          </div>
          <Computer />
        </section>
        <Work />
        <section id="services" className="wrap pair section">
          <div>
            <div className="micro">
              <Star />
              Services
            </div>
            <h2>
              What do <br />
              you <em>need?</em>
            </h2>
          </div>
          <div className="offer-list">
            {services.map((s) => (
              <article key={s.key}>
                <h3>
                  <a href={"/brief?stage=" + s.key}>
                    <span>{s.title}</span>
                    <span className="service-link">Plan this</span>
                  </a>
                </h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="plan-strip" aria-labelledby="plan-heading">
          <div className="wrap">
            <div className="print-art">
              <Picture
                name="brief-printer"
                alt="An orange printer producing a sketch of a web page."
                sizes="(max-width: 700px) 82vw, 44vw"
              />
            </div>
            <div className="plan-copy">
              <div className="micro">
                <Star />
                Website planner
              </div>
              <h2 id="plan-heading">
                Two questions.
                <br />
                One <em>clear plan.</em>
              </h2>
              <p>
                See which pages you need, how customers will use them and what
                to check before launch. Save your plan for free.
              </p>
              <a className="button" href="/brief">
                <Printer size={20} aria-hidden="true" />
                Plan my website
              </a>
            </div>
          </div>
        </section>
        <section id="studio" className="wrap section pair bio">
          <div>
            <div className="micro">
              <Star />
              About me
            </div>
            <h2>
              Hi, I’m <em>Abhinay.</em>
            </h2>
          </div>
          <div className="bio-copy">
            <p>
              When a customer asks, “Can you send me your website?” I want you
              to feel good about the link you share.
            </p>
            <p>
              I’m an independent designer and developer in Hyderabad. You’ll
              work directly with me from the first sketch to the day your site
              goes live.
            </p>
            <span className="signature">Abhinay Kumar</span>
          </div>
        </section>
        <section className="wrap process" aria-label="How I work">
          <div>
            <h3>First, we talk</h3>
            <p>
              Tell me what you sell and who buys it. We’ll agree on the pages,
              budget and launch date.
            </p>
          </div>
          <div>
            <h3>You try the design</h3>
            <p>
              I send a working preview. Try an enquiry on your own phone and
              tell me what feels off.
            </p>
          </div>
          <div>
            <h3>We go live</h3>
            <p>
              After your approval, I connect the domain, check links and forms,
              and walk you through the handover.
            </p>
          </div>
        </section>
        <section className="wrap section pair" id="faq">
          <div>
            <div className="micro">
              <Star />
              FAQ
            </div>
            <h2>
              Before <br />
              we <em>start.</em>
            </h2>
          </div>
          <div>
            {questions.map(([question, answer]) => (
              <Faq key={question} question={question}>
                <p>{answer}</p>
              </Faq>
            ))}
          </div>
        </section>
      </main>
    </StudioFrame>
  );
}
