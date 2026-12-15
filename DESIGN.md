# The MakeMySites design

## Art direction

The homepage is the page someone opens immediately after a personal introduction. The two-line question “Send me your website.” is big enough to read at arm’s length. On the right, an orange printer is feeding out a little website sketch. Pressing the photo opens a project brief. On a phone, show Abhinay’s name, the main action and two real clients before the image.

## Palette and type

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#F8F8F2` | Main canvas |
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
| Header | MakeMySites wordmark, Client work, Studio, Brief printer, Get in touch | Jump directly to work, a plan or the person |
| Hero | The question, Abhinay’s introduction, orange printer and the two client names | Make my brief or See client work |
| Work | “Two sites, two jobs.” An actual screenshot and a sentence describing the customer’s task | Open each case and try the live customer journey |
| Studio | “You’ll work directly with me.” A short signed introduction and four questions | Check scope, costs, takeover and ownership |
| Footer | “Send me what you have.” Email and WhatsApp | Start with a name, an old site or a prototype |
| Brief printer | A short form and a paper receipt. Use a vertical arrangement on mobile. | Review, copy, take a text download, print or share |
| Client case | One decision, its screenshot and a three-step walkthrough | Try the real website and inspect the result |

Use a short press movement once, when the visitor reviews their brief. Respect reduced motion. Print only the receipt. Keep links and keyboard focus visible. Recheck 320px, 390px and a desktop width after typography changes.

## Editing map

`components/studio/Studio.tsx` owns the common header, footer and image treatment. Edit the homepage in `app/page.tsx`, client stories and contact details in `lib/studio.ts`, recommendations in `lib/brief.ts`, printer behaviour in `components/studio/BriefPrinter.tsx` and visual tokens in `public/press-assets/studio.css`.
