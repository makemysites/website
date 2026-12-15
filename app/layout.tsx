import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { origin, pageMeta } from "@/lib/studio";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  ...pageMeta(
    "MakeMySites | Business websites by Abhinay Kumar",
    "Independent web design in Hyderabad. See two client sites and create a website brief for your business.",
    "/",
  ),
  icons: { icon: "/press-assets/studio-mark.png" },
};
export const viewport: Viewport = { themeColor: "#f8f8f2" };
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
