import { StudioFrame } from "@/components/studio/Studio";
import { Star } from "@/components/studio/Artwork";
import { BriefPrinter } from "@/components/studio/BriefPrinter";
import { pageMeta, contact, email } from "@/lib/studio";
export const metadata = pageMeta(
  "Website planner | MakeMySites",
  "Create a free, one-page website plan. Choose your starting point and customer goal, then print, save or share your brief.",
  "/brief",
);
export default function Brief() {
  return (
    <StudioFrame kind="printer-page">
      <main id="main-content" className="wrap brief-main">
        <div className="brief-title">
          <div className="micro">
            <Star />
            Website planner
          </div>
          <h1>
            Plan your <em>website.</em>
          </h1>
          <p>
            Two choices give you a one-page plan to keep. Change your answers as
            often as you like.
          </p>
        </div>
        <noscript>
          <p>
            The planner needs JavaScript. You can also reach me on{" "}
            <a href={contact}>WhatsApp</a> or{" "}
            <a href={"mailto:" + email}>email</a>.
          </p>
          <style>{".workspace{display:none!important}"}</style>
        </noscript>
        <BriefPrinter />
      </main>
    </StudioFrame>
  );
}
