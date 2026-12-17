export const stages = {
  first: {
    label: "Build my first site",
    bring:
      "A short description of the business, the services or products you offer, and a few photos customers can recognise.",
  },
  redesign: {
    label: "Redesign my site",
    bring:
      "The current website, a page customers find confusing, and a list of content or URLs that need to carry over.",
  },
  existing: {
    label: "Finish a site in progress",
    bring:
      "A preview of the current build, the stack if you know it, and the features that still need finishing. We can discuss repository access separately.",
  },
} as const;
export const goals = {
  enquire: {
    label: "Send an enquiry",
    flow: [
      "What the business offers",
      "A relevant example of the work",
      "A short enquiry or WhatsApp conversation",
    ],
    decision:
      "Keep the contact action beside each service so a customer can ask about the one they have just seen.",
    check:
      "Send one test enquiry from a phone and confirm that it reaches the right person.",
  },
  book: {
    label: "Book a time",
    flow: [
      "Choose a service",
      "Pick a suitable appointment time",
      "Review the booking confirmation",
    ],
    decision:
      "Show duration, location and what to bring before asking someone to choose a time.",
    check:
      "Walk through booking, confirmation and rescheduling using a test appointment.",
  },
  visit: {
    label: "Visit a location",
    flow: [
      "What to expect at the location",
      "Opening hours and address",
      "Directions or a call before visiting",
    ],
    decision:
      "Put the address, hours and directions together so people can make the decision from their phone.",
    check:
      "Open the directions link on a phone and verify the pin, entrance and opening hours.",
  },
  shop: {
    label: "Buy a product",
    flow: [
      "Explore the catalogue",
      "Check a product and delivery details",
      "Buy and receive confirmation",
    ],
    decision:
      "Put the price, delivery information and available options next to the purchase action.",
    check:
      "Complete a test order and verify delivery details and the customer confirmation.",
  },
} as const;
export function normalizeSite(raw: string): string | null {
  const value = raw.trim();
  if (!value) return "";
  if (/\s/.test(value)) return null;
  try {
    const url = new URL(
      /^[a-z][a-z\d+.-]*:/i.test(value) ? value : "https://" + value,
    );
    if (
      !["http:", "https:"].includes(url.protocol) ||
      !url.hostname.includes(".") ||
      url.username ||
      url.password
    )
      return null;
    return url.href;
  } catch {
    return null;
  }
}
export const signature = "Prepared with MakeMySites · Abhinay Kumar";
