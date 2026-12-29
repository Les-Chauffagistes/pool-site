import { ExternalLink } from "lucide-react";
import ProductLogo from "../components/ProductLogo";
import SmartLink from "../components/SmartLink";
import styles from "../components/products.module.css";
import { isExternal, productGroups, products } from "../constants/products";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata("/outils");

export default function ToolsPage() {
  return (
    <main className={styles.toolsPage}>
      <header className={styles.toolsHeader}>
        <h1>Nos outils</h1>
        <p>
          Tout ce que les Chauffagistes mettent à disposition des mineurs : à quoi sert chaque
          outil, et à qui il s’adresse.
        </p>
      </header>

      {productGroups.map((group) => (
        <section key={group.title} className={styles.group}>
          <h2>{group.title}</h2>

          <div className={`${styles.grid} ${styles.groupGrid}`}>
            {group.products.map((id) => {
              const product = products[id];
              return (
                <article key={id} id={id} className={`${styles.card} ${styles.product}`}>
                  <div className={styles.cardHeader}>
                    <ProductLogo logo={product.logo} />
                    <h3>{product.name}</h3>
                  </div>

                  <p>{product.summary}</p>

                  <p className={styles.audience}>
                    <strong>Pour qui :</strong> {product.audience}
                  </p>

                  <div className={styles.productLinks}>
                    {product.links.map(({ label, href }, index) => (
                      <SmartLink
                        key={href}
                        href={href}
                        className={index === 0 ? styles.productLink : `${styles.productLink} ${styles.secondary}`}
                      >
                        {label}
                        {isExternal(href) && <ExternalLink size={14} aria-hidden="true" />}
                      </SmartLink>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
