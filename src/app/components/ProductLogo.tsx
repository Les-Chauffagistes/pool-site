import Image from "next/image";
import type { ProductLogo as Logo } from "@/app/constants/products";
import styles from "./products.module.css";

// Décoratif : le nom du produit est toujours affiché à côté.
export default function ProductLogo({ logo }: Readonly<{ logo: Logo }>) {
  if ("icon" in logo) {
    const Icon = logo.icon;
    return (
      <span className={styles.logo} aria-hidden="true">
        <Icon size={24} />
      </span>
    );
  }

  const size = logo.size ?? 48;
  return (
    <span className={`${styles.logo} ${styles.logoImage}`} aria-hidden="true">
      <Image src={logo.image} alt="" width={size} height={size} quality={90} />
    </span>
  );
}
