import Image from "next/image";
import Link from "next/link";
import styles from "../pool.module.css";
import SantaHat from "../../components/christmas/SantaHat";

export default function Hero() {
  return (
    <section style={{ minHeight: 500, paddingTop: 90 }}>
      <div
        className={styles.container}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          flexWrap: "wrap",
        }}
      >
        <div
          className={styles.fadeUp}
          style={{ flex: 1, minWidth: 280 }}
        >
          <h1>
            Minage Bitcoin collectif.
            <br />
            <span style={{ color: "var(--accent)" }}>0 % de frais.</span> Chaleur utile.
          </h1>

          <p style={{ marginTop: 16, maxWidth: 520 }}>
            Solution de minage Bitcoin Française valorisant la chaleur des machines pour le chauffage,
            sans frais sur les blocs.
          </p>

          <div
            style={{
              marginTop: 32,
              display: "flex",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <a className={styles.button} href="/pool/modes">
              Commencer à miner
            </a>

            <Link
              href="/outils"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 14px",
                borderRadius: 14,
                textDecoration: "none",
                color: "inherit",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                transition: "all 0.15s ease",
              }}
            >
              <span
                style={{
                  display: "flex",
                  flexDirection: "column",
                  lineHeight: 1.2,
                }}
              >
                <span
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 700,
                  }}
                >
                  Nos outils
                </span>

                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-muted)",
                  }}
                >
                  Dashboard, chauffage, duels de mineurs, API…
                </span>
              </span>
            </Link>
          </div>
        </div>

        <div
          style={{
            flexShrink: 0,
            width: "100%",
            maxWidth: 300,
            margin: "0 auto",
          }}
        >
          <SantaHat>
            <Image
              src="/brand-icon-dark.png"
              width={300}
              height={300}
              alt="Chauffagistes"
              unoptimized
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
          </SantaHat>
        </div>
      </div>
    </section>
  );
}