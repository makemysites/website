import type { MetadataRoute } from "next";
import { origin, projects } from "@/lib/studio";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/brief", ...projects.map((p) => "/work/" + p.slug)].map(
    (path) => ({ url: origin + path }),
  );
}
