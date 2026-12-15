import { Eyeline, StudioFrame } from "@/components/studio/Studio";
import { BriefPrinter } from "@/components/studio/BriefPrinter";
import { pageMeta, contact, email } from "@/lib/studio";
export const metadata = pageMeta(
  "The brief printer | MakeMySites",
  "Make a one-page website brief around your customers. Print, download or share the result.",
  "/brief",
);
export default function Brief() {
  return (
    <StudioFrame kind="printer-page">
      <main id="main-content" className="wrap brief-main">
        <a className="back" href="/">
          Back to the studio
        </a>
        <div className="brief-title">
          <Eyeline>Plan your website</Eyeline>
          <h1>
            The brief <em>printer.</em>
          </h1>
          <p>
            Choose a starting point and a customer action. Take the one-page
            plan with you, or use it to start a conversation with me.
          </p>
        </div>
        <noscript>
          <p className="no-script">
            The printer uses JavaScript. You can describe your project on{" "}
            <a href={contact}>WhatsApp</a> or{" "}
            <a href={"mailto:" + email}>email</a>.
          </p>
          <style>{".workspace {display:none!important}"}</style>
        </noscript>
        <BriefPrinter />
      </main>
    </StudioFrame>
  );
}
