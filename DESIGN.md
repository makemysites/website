# The MakeMySites design

## Art direction

The homepage is the page someone opens after a personal introduction. “I build websites you can pass on.” identifies the service and the referral behind the visit. The hero offers a direct WhatsApp conversation and a link to real client work. Its orange printer opens a two-question website planner. On phones, the printer becomes a compact illustrated link.

## Palette and type

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#F5F7FA` | Cool paper behind the ultramarine ink and lilac printer |
| Ink | `#191922` | Headings and contact button |
| Ultramarine | `#2939C5` | Main action, selected word, focus and footer |
| Muted ink | `#51535C` | Supporting copy |
| Rules | `#C9CDC8` | Dividers |
| Tangerine | Around `#F76411` in the photograph | Printer body |
| Lilac | Around `#C9B5F9` in the photograph | Image background. The receipt tray is `#E5DFFA`. |

Use self-hosted DM Sans at 400 and 700. Cormorant Garamond Bold Italic gives one word in a heading the look of a printed invitation. Use large type and a single image to give the hero its shape. Keep customer instructions at reading size. Desktop uses a wide two-column spread. At 780px, stack the hero. At 640px, the navigation becomes a keyboard-operable Menu.

## What each section does

| Surface | Copy and content | Action |
| --- | --- | --- |
| Header | MakeMySites wordmark, Client work, How I work, Website planner, Get in touch | Jump directly to work, a plan or the person |
| Hero | The offer, Abhinay’s introduction and the orange printer | WhatsApp Abhinay, see client work or open the planner |
| Work | Actual desktop and mobile screenshots of each client site, with the customer’s task | Open each case and try the live customer journey |
| Studio | “You’ll work directly with me.” A short signed introduction and four questions | Check scope, costs, takeover and ownership |
| Footer | “What should your website do?” Email and WhatsApp | Start with a name, an old site or a prototype |
| Website planner | Two questions, optional details and a paper receipt. Show the result on request on phones. | Review, edit answers, copy, download, print or share |
| Client case | One decision, a full-size mobile screenshot link and a three-step walkthrough | Try the real website and inspect the result |

Use a short press movement once, when the visitor reviews their brief. Respect reduced motion. Print only the receipt. Keep links and keyboard focus visible. Recheck 320px, 390px and a desktop width after typography changes.

## Editing map

`components/studio/Studio.tsx` owns the common header, footer and image treatment. Edit the homepage in `app/page.tsx`, client stories and contact details in `lib/studio.ts`, recommendations in `lib/brief.ts`, printer behaviour in `components/studio/BriefPrinter.tsx` and visual tokens in `public/press-assets/studio.css`.
