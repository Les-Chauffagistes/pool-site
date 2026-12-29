import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { isProduction } from "@/lib/urls";
import { siteUrl } from "./seo";

export default async function robots(): Promise<MetadataRoute.Robots> {
  await connection();
  return {
    rules: {
      userAgent: "*",
      ...(isProduction() ? { allow: "/" } : { disallow: "/" }),
    },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}