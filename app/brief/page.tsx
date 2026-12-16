import { StudioFrame } from "@/components/studio/Studio";
import { BriefPrinter } from "@/components/studio/BriefPrinter";
import { pageMeta, contact, email } from "@/lib/studio";
export const metadata = pageMeta(
  "Website planner | MakeMySites",
  "Make a one-page website brief around your customers. Print, download or share the result.",
  "/brief",
);
export default function Brief() {
  return (
    <StudioFrame kind="printer-page">
      <main id="main-content" className="wrap brief-main">
        <a className="back" href="/">
          Back to MakeMySites
        </a>
        <div className="brief-title">
          <h1>Plan your website.</h1>
          <p>
            Answer two questions for a one-page plan. You’ll see what customers
            will do on your site and what to prepare before building it.
          </p>
        </div>
        <noscript>
          <p className="no-script">
            The planner uses JavaScript. You can describe your project on{" "}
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
