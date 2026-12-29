import { StudioFrame } from "@/components/studio/Studio";
import { Star, Picture } from "@/components/studio/Artwork";
export default function NotFound() {
  return (
    <StudioFrame kind="error-page">
      <main id="main-content" className="wrap hero">
        <div className="hero-copy">
          <div className="micro">
            <Star />
            Error 404
          </div>
          <h1>
            Page <em>missing.</em>
          </h1>
          <p>That link is out of date or the page has moved.</p>
          <div className="actions">
            <a className="button blue-btn" href="/">
              Homepage
            </a>
            <a className="button outline" href="/#work">
              View my work
            </a>
          </div>
        </div>
        <Picture name="mac" alt="" sizes="(max-width:720px) 70vw, 35vw" />
      </main>
    </StudioFrame>
  );
}
