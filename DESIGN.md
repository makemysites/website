# MakeMySites

## Design direction

The smiling cobalt computer is the way into the website planner. Its cream screen, blue shell and small orange light connect the paper background, the primary action and the existing orange brief printer. The printer shows up where a visitor is ready to make a plan. Client sites occupy the first section after the introduction.

| Element | Specification | Purpose |
| --- | --- | --- |
| Paper | #FBFAF5 | Quiet background for the blue computer and photography |
| Text | #151517 and #48494D | Headings and readable supporting text |
| Action | #263CED | Primary action, initials, links and focus |
| Planner | #CDBAF7 and #D5C7FA | Orange printer and generated plan |
| Headings | Instrument Sans, Instrument Serif Italic | Two-line lead with one contrasting phrase |
| Details | DM Sans, Caveat and system monospace | Body, short handwritten notes and section labels |

Self-hosted fonts use the SIL Open Font License. The small Caveat file is a subset for the two handwritten annotations and signature. Keep the license notices under public/press-assets/fonts. Expand the subset if you change those phrases. The cover computer, city lights and glass backdrops are original generated art. The portfolio screens and printer illustration are from the original site. Keep screenshots accurate when updating project content.

## Code map

| Source | Responsibility |
| --- | --- |
| app/page.tsx | Personal introduction, services, process, planner invitation and answers |
| app/work/[slug]/page.tsx | Static client pages, project narrative and client links |
| app/brief/page.tsx | Planner introduction and fallback contacts |
| components/studio/Artwork.tsx | Brand mark, responsive sources and project frames |
| components/studio/Showcase.tsx | Computer, project list and screenshot viewer |
| components/studio/BriefPrinter.tsx | Form and preview, validation, print, copy and export |
| components/studio/Studio.tsx and MobileMenu.tsx | Shared navigation, disclosure controls and contacts |
| lib/studio.ts and lib/brief.ts | Client data, contact destinations and planner content |
| public/press-assets/studio.css | Styles, print layout and motion preferences, imported at build time |
| app/layout.tsx | Local font preload, icons, metadata and structured data |

## Review checklist

Check the computer with Enter, the menu with Escape, and both project layouts with Tab. A service should open the right starting point. Saving a plan should never require an account or submitting personal details. A text download should include the same suggestions as the displayed plan. Confirm the printout is legible and a long website address wraps. Check every case on a phone and make sure the image zoom is reversible.

The website keeps its original Next.js App Router, route names, contact destinations, search metadata paths and sitemap. The separate outreach utility is outside this portfolio redesign.
