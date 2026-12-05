import Image from "next/image";
import Link from "next/link";
import { Bitcoin, BookOpenText, Thermometer, Trophy } from "lucide-react";
import styles from "./page.module.css";
import poolStyles from "./pool/pool.module.css";
import Partners from "./pool/components/Partners";
import SantaHat from "./components/christmas/SantaHat";

const tools = [
  { label: "La pool", href: "/pool", icon: <Bitcoin size={24} aria-hidden="true" /> },
  {
    label: "Contenders",
    href: "https://contenders.chauffagistes-btc.fr/",
    icon: <Trophy size={24} aria-hidden="true" />,
  },
  {
    label: "ChauffAssistant",
    href: "https://chauffassistant.chauffagistes-btc.fr/",
    icon: <Thermometer size={24} aria-hidden="true" />,
  },
  {
    label: "Wiki",
    href: "https://learn.chauffagistes-btc.fr/",
    icon: <BookOpenText size={24} aria-hidden="true" />,
  },
  {
    label: "Discord",
    href: "https://discord.gg/5s9xfbZPBR",
    icon: <Image src="/Discord-Symbol-White.svg" alt="" width={24} height={24} />,
  },
];

const otherLinks = [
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
    label: "Shares Viewer",
    href: "https://shares-viewer.chauffagistes-btc.fr/",
    icon: <Bitcoin size={20} aria-hidden="true" />,
  },
];

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroInner}>
            <SantaHat>
              <Image
                src="/brand-icon.png"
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

            <div className={styles.closingText}>
              <p>
                Au-delà de la pool, Les Chauffagistes défendent une approche plus
                intelligente de l’énergie : utiliser le minage comme une brique technique
                capable de produire à la fois de la sécurité pour le réseau Bitcoin et de
                la chaleur réellement exploitée.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.linkSection} aria-labelledby="outils">
        <h2 id="outils">Nos outils</h2>
        <div className={styles.toolsLinks}>
          {tools.map(({ label, href, icon }) => {
            const external = href.startsWith("https://");
            return (
              <Link
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                {icon}
                {label}
              </Link>
            );
          })}
        </div>
      </section>

      <section className={styles.linkSection} aria-labelledby="autre">
        <h2 id="autre">Autre</h2>
        <div className={styles.otherLinks}>
          {otherLinks.map(({ label, href, icon }) => (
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
