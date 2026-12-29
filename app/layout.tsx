import "../public/press-assets/studio.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { origin, pageMeta } from "@/lib/studio";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  ...pageMeta(
    "MakeMySites | Web design and development by Abhinay Kumar",
    "I design and build business websites in Hyderabad. Explore client projects, plan your first site or talk to me about a redesign.",
    "/",
  ),
  icons: {
    icon: [
      { url: "/press-assets/mark.svg", type: "image/svg+xml" },
      {
        url: "/press-assets/studio-mark.png",
        type: "image/png",
        sizes: "64x64",
      },
    ],
    apple: "/press-assets/touch.png",
  },
};
export const viewport: Viewport = { themeColor: "#fbfaf5" };
const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "MakeMySites",
  url: origin,
  logo: origin + "/press-assets/touch.png",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  founder: { "@type": "Person", name: "Abhinay Kumar" },
  description: "Independent website design and development for businesses.",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        {/* Chrome checks the incoming page's transition setting before external CSS can finish loading. */}
        <style>{`@media (prefers-reduced-motion: no-preference) {
          @view-transition { navigation: auto; }
        }`}</style>
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href="/press-assets/fonts/instrument.woff2"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href="/press-assets/fonts/italic.woff2"
        />

        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href="/press-assets/fonts/dmsans.woff2"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
