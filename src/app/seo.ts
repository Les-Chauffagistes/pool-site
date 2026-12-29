import type { Metadata } from "next";
import { productUrl } from "@/lib/urls";

export const siteUrl = () => productUrl(undefined, "");
export const siteName = "Les Chauffagistes";

export const pages = {
  "/": {
    title: "Les Chauffagistes – Minage Bitcoin et chaleur utile",
    description:
      "Découvrez Les Chauffagistes, une communauté francophone dédiée au minage de Bitcoin et à la récupération de chaleur, avec une pool à 0 % de frais.",
  },
  "/pool": {
    title: "Pool de minage Bitcoin française à 0 % de frais",
    description:
      "Rejoignez la pool Bitcoin des Chauffagistes à 0 % de frais sur les blocs. Consultez ses statistiques et choisissez votre mode de minage.",
  },
  "/pool/stats": {
    title: "Statistiques de la pool Bitcoin",
    description:
      "Suivez le hashrate de la pool Bitcoin des Chauffagistes, l’état de son infrastructure, les machines connectées et les meilleures shares.",
  },
  "/pool/modes": {
    title: "Modes de minage Bitcoin",
    description:
      "Comparez le minage Bitcoin en solo, en équipe et en pool. Choisissez un mode et suivez le guide pour configurer votre mineur.",
  },
  "/pool/modes/solo": {
    title: "Configurer le minage Bitcoin en solo",
    description:
      "Configurez votre mineur Bitcoin en solo avec l’adresse Stratum et les identifiants de connexion des Chauffagistes.",
  },
  "/pool/modes/team": {
    title: "Configurer le minage Bitcoin en équipe",
    description:
      "Configurez vos mineurs Bitcoin en équipe avec Les Chauffagistes et utilisez une adresse Bitcoin commune pour la récompense.",
  },
  "/pool/modes/pool": {
    title: "Rejoindre la pool Bitcoin communautaire",
    description:
      "Rejoignez la pool Bitcoin communautaire des Chauffagistes et découvrez comment la récompense d’un bloc est répartie entre les mineurs.",
  },
  "/outils": {
    title: "Nos outils de minage Bitcoin",
    description:
      "Pool, dashboard, chauffage par minage, duels de mineurs, boutique et API : tous les outils des Chauffagistes, à quoi ils servent et à qui ils s’adressent.",
  },
};

export function pageMetadata(path: keyof typeof pages): Metadata {
  const { title, description } = pages[path];
  const socialTitle = path === "/" ? title : `${title} | ${siteName}`;
  const image = {
    url: "/brand.jpg",
    width: 415,
    height: 414,
    alt: siteName,
  };

  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName,
      locale: "fr_FR",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary",
      title: socialTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
