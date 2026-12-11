import Link from "next/link";
import { isExternal } from "@/app/constants/products";

type SmartLinkProps = Readonly<{
  href: string;
  className?: string;
  children: React.ReactNode;
}>;

// Lien interne via next/link, lien externe dans un nouvel onglet.
export default function SmartLink({ href, className, children }: SmartLinkProps) {
  if (isExternal(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
