import type { Metadata } from "next";
export const origin = "https://www.makemysites.in";
export const phone = "918074782997";
export const email = "tippaniabhinay@gmail.com";
export const whatsapp = (message: string) =>
  "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
export const contact = whatsapp(
  "Hi Abhinay, I’d like to talk about a website for my business.",
);
export function pageMeta(
  title: string,
  description: string,
  path: string,
): Metadata {
  const image = {
    url: origin + "/press-assets/share.jpg?v=studio-2",
    width: 1200,
    height: 630,
    alt: "MakeMySites and its orange website brief printer",
  };
  return {
    title,
    description,
    alternates: { canonical: origin + path },
    openGraph: {
      title,
      description,
      url: origin + path,
      siteName: "MakeMySites",
      type: "website",
      locale: "en_IN",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
export const projects = [
  {
    slug: "victor-mobility",
    name: "Victor Mobility",
    theme: "victor",
    sector: "Corporate transport",
    domain: "victormobility.in",
    img: "victor-home",
    alt: "Victor Mobility’s India homepage showing a car rental service and enquiry options.",
    mobileImage: "/press-assets/victor-mobile.webp",
    mobileWidth: 375,
    mobileHeight: 730,
    mobileAlt: "Victor’s mobile fleet page with a Tata Nexon and its vehicle enquiry button.",
    pitch: "Choose a vehicle and ask for a quote for that exact model.",
    summary:
      "A visitor can explore transport services, filter the fleet and bring a specific vehicle into a conversation with Victor.",
    decision: "Keep the vehicle in the enquiry.",
    story:
      "Someone arranging transport might know they need a sedan or an electric vehicle before they know a model name. The fleet page lets them start with that choice. When they enquire, the next page carries the model with them.",
    steps: [
      [
        "Choose a category",
        "Use Sedan or Electric Vehicles to narrow the fleet.",
      ],
      [
        "Explore a vehicle",
        "See its name, typical use and the option to request a quote.",
      ],
      [
        "Take the choice with you",
        "Open the vehicle enquiry. The selected model travels with the link.",
      ],
    ],
    live: "https://victormobility.in/india",
    task: "https://victormobility.in/india/fleet",
    taskName: "Try the fleet page",
    notes:
      "A model-specific contact link carries both the vehicle and category into the enquiry. A visitor can copy the link to pass the same choice to a colleague.",
  },
  {
    slug: "taxccounts",
    name: "TAXCCOUNTS",
    theme: "tax",
    sector: "Accounting & tax advisory",
    domain: "taxccounts.com",
    img: "taxccounts-home",
    alt: "TAXCCOUNTS homepage with service navigation by country and a consultation link.",
    mobileImage: "/press-assets/tax-mobile.webp",
    mobileWidth: 390,
    mobileHeight: 759,
    mobileAlt: "The TAXCCOUNTS mobile Services menu open to its list of countries.",
    pitch: "Choose a country, find a tax service and request a consultation.",
    summary:
      "A visitor can choose a country, find a relevant accounting or tax service and reach a consultation request.",
    decision: "Choose the country first.",
    story:
      "A business owner might not know the formal name of a tax service. They usually know where their business operates. The services navigation gives them that starting point, with a consultation option when they want to talk.",
    steps: [
      [
        "Choose a country",
        "Open Services and choose the country relevant to the business.",
      ],
      [
        "Find a service",
        "Follow a grouping such as taxation, accounting or business registration.",
      ],
      [
        "Get in touch",
        "Use the consultation link to describe what the business needs.",
      ],
    ],
    live: "https://www.taxccounts.com/",
    task: "https://www.taxccounts.com/contact",
    taskName: "See the consultation page",
    notes:
      "The country-first navigation gives the service catalogue an understandable order. A separate consultation destination gives visitors another route when they are unsure which service to choose.",
  },
] as const;
export type Project = (typeof projects)[number];
