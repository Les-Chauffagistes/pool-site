import { pageMetadata } from "@/app/seo";

export const metadata = pageMetadata("/pool/modes");

export default function ModesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
