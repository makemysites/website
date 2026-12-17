import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { origin, pageMeta } from "@/lib/studio";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  ...pageMeta(
    "MakeMySites | Business websites by Abhinay Kumar",
    "Abhinay Kumar builds first websites, redesigns existing sites and finishes prototypes. Explore his client work, plan a website or reach him on WhatsApp.",
    "/",
  ),
  icons: { icon: "/press-assets/studio-mark.png" },
};
export const viewport: Viewport = { themeColor: "#f5f7fa" };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link
          rel="preload"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
          href="/press-assets/fonts/studio-bold.woff"
        />
        <link rel="stylesheet" href="/press-assets/studio.css" />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
