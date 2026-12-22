import type { MetadataRoute } from "next";
import { SITE, seo } from "../content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(seo).map((slug) => ({ url: `${SITE}/${slug}` }));
}
