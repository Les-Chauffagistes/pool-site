import type { Metadata } from "next";
import { connection } from "next/server";
import { isProduction, productUrl } from "@/lib/urls";
import { siteName, siteUrl } from "./seo";
import "@chauffagistes/cmn/ui/navbar.css";
import "./globals.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Christmas from "./components/christmas/Christmas";

export async function generateMetadata(): Promise<Metadata> {
  // Le domaine dépend de l'environnement : lu à chaque requête, jamais figé au build.
  await connection();
  return {
    robots: isProduction() ? undefined : { index: false, follow: false },
    title: {
      default: siteName,
      template: `%s | ${siteName}`,
    },
    metadataBase: new URL(siteUrl()),

    icons: {
      icon: [
        { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-64.png", sizes: "64x64", type: "image/png" },
        { url: "/brand-icon-dark.png", sizes: "1024x1024", type: "image/png" },
      ],
      shortcut: "/favicon-32.png",

      apple: [
        { url: "/apple-touch-icon.png" },
        { url: "/apple-touch-icon-128.png", sizes: "128x128" },
        { url: "/apple-touch-icon-256.png", sizes: "256x256" },
        { url: "/apple-touch-icon-512.png", sizes: "512x512" },
      ],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await connection();
  return (
    <html lang="fr">
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/config.js" />
        {isProduction() && (
          <script
            defer
            src={productUrl("umami", "/script.js")}
            data-website-id="5d4a53d1-1cca-4318-bbd5-2b632ef0c46a"
          ></script>
        )}
        <meta name="theme-color" content="#cc640e" />
      </head>

      <body>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100dvh",
          }}
        >
          <Christmas />
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
