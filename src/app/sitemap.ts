import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { pages, siteUrl } from "./seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  return Object.keys(pages).map((path) => ({ url: new URL(path, siteUrl()).href }));
}
