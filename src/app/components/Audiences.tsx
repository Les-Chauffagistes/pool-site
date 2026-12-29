import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { audiences, products } from "@/app/constants/products";
import ProductLogo from "./ProductLogo";
import SmartLink from "./SmartLink";
import styles from "./products.module.css";

// Section « Pour qui ? » de l'accueil : un profil de visiteur par carte, avec des
// exemples concrets et les outils qui y répondent (liens vers /outils).
export default function Audiences() {
  return (
    <section aria-labelledby="pour-qui">
      <div className={styles.sectionHeader}>
        <h2 id="pour-qui">Pour qui&nbsp;?</h2>
        <p>Seul chez vous, à plusieurs, pour le défi ou pour les données : voici par où commencer.</p>
      </div>

      <div className={styles.grid}>
        {audiences.map(({ id, title, icon, description, examples, products: productIds, cta }) => (
          <article key={id} className={styles.card}>
            <div className={styles.cardHeader}>
              <ProductLogo logo={{ icon }} />
              <h3>{title}</h3>
            </div>

            <p>{description}</p>

            <ul className={styles.examples}>
              {examples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>

            <div className={styles.cardFooter}>
              <div className={styles.chips}>
                <span className={styles.chipsLabel}>Outils</span>
                {productIds.map((productId) => (
                  <Link key={productId} href={`/outils#${productId}`} className={styles.chip}>
                    {products[productId].name}
                  </Link>
                ))}
              </div>

              <SmartLink href={cta.href} className={styles.cta}>
                {cta.label}
                <ArrowRight size={16} aria-hidden="true" />
              </SmartLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
