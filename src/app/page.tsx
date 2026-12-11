import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./page.module.css";
import poolStyles from "./pool/pool.module.css";
import Partners from "./pool/components/Partners";
import HomeStats from "./components/HomeStats";
import Audiences from "./components/Audiences";
import { DISCORD_INVITE_CODE, HEATBOARD_URL } from "./constants/columns";
import { pageMetadata, siteName, siteUrl } from "./seo";
import SantaHat from "./components/christmas/SantaHat";

export const metadata = pageMetadata("/");

// Accès rapide pour les habitués ; l'orientation des nouveaux visiteurs se fait dans « Pour qui ? ».
const tools = [
  {
    label: "Heatboard",
    href: `${HEATBOARD_URL}/`,
    icon: <Image src="/tools/heatboard-icon-dark.png" alt="" width={24} height={24} />,
  },
  {
    label: "La pool",
    href: "/pool",
    icon: <Image src="/brand-icon-dark.png" alt="" width={24} height={24} />,
  },
  {
    label: "Contenders",
    href: "https://contenders.chauffagistes-btc.fr/",
    icon: <Image src="/tools/contenders-icon-dark.png" alt="" width={24} height={24} />,
  },
  {
    label: "ChauffAssistant",
    href: "https://chauffassistant.chauffagistes-btc.fr/",
    icon: <Image src="/tools/chauffassistant-logo.webp" alt="ChauffAssistant" width={132} height={44} />,
    logoIncludesLabel: true,
  },
  {
    label: "Wiki",
    href: "https://learn.chauffagistes-btc.fr/",
    icon: <Image src="/tools/wiki.png" alt="" width={24} height={24} />,
  },
];

const socialLinks = [
  {
    label: "Discord",
    href: `https://discord.gg/${DISCORD_INVITE_CODE}`,
    icon: <Image src="/Discord-Symbol-White.svg" alt="" width={20} height={20} />,
  },
  {
    label: "X",
    href: "https://x.com/Chauff_pool",
    icon: <Image src="/x.svg" alt="" width={20} height={20} />,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@chauffagistes",
    icon: <Image src="/youtube-app-white-icon.svg" alt="" width={20} height={20} />,
  },
  {
    label: "GitHub",
    href: "https://github.com/Les-Chauffagistes",
    icon: <Image src="/GitHub_Invertocat_Light.svg" alt="" width={20} height={20} />,
  },
];

export default function HomePage() {
  const homeUrl = new URL("/", siteUrl).href;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${homeUrl}#website`,
        name: siteName,
        url: homeUrl,
        inLanguage: "fr",
        publisher: { "@id": `${homeUrl}#organisation` },
      },
      {
        "@type": "Organization",
        "@id": `${homeUrl}#organisation`,
        name: siteName,
        url: homeUrl,
        logo: new URL("/brand-icon-dark.png", siteUrl).href,
        sameAs: socialLinks.map(({ href }) => href),
      },
    ],
  };

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroInner}>
            <SantaHat>
              <Image
                src="/brand-icon-dark.png"
                width={180}
                height={180}
                alt="Chauffagistes"
                priority
              />
            </SantaHat>

            <div className={styles.heroText}>
              <p className={styles.eyebrow}>Communauté Bitcoin & chaleur utile</p>
              <h1 className={styles.heroTitle}>Les Chauffagistes</h1>
              <p className={styles.heroLead}>
                Les Chauffagistes, c’est une communauté qui promeut un minage de Bitcoin
                utile, concret et ancré dans le réel. Notre conviction est simple : la
                chaleur produite par les mineurs ne doit pas être considérée comme une
                perte, mais comme une ressource.
              </p>
            </div>
          </div>
        </div>
      </section>

      <HomeStats />

      <Audiences />

      <section className={styles.linkSection} aria-labelledby="acces-rapide">
        <h2 id="acces-rapide">Accès rapide</h2>
        <div className={styles.toolsLinks}>
          {tools.map(({ label, href, icon, logoIncludesLabel }) => {
            const external = href.startsWith("https://");
            return (
              <Link
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                {icon}
                {logoIncludesLabel ? null : label}
              </Link>
            );
          })}
        </div>
        <Link href="/outils" className={styles.allTools}>
          Tous nos outils et à quoi ils servent
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <section className={styles.linkSection} aria-labelledby="reseaux">
        <h2 id="reseaux">Réseaux</h2>
        <div className={styles.socialLinks}>
          {socialLinks.map(({ label, href, icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">
              {icon}
              {label}
            </a>
          ))}
        </div>
      </section>

      <div className={poolStyles.pool}>
        <Partners embedded />
      </div>
    </main>
  );
}
