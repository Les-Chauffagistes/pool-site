import { pageMetadata } from "@/app/seo";

export const metadata = pageMetadata("/pool/stats");

export default function StatsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
