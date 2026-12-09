import type { LucideIcon } from "lucide-react";
import { Activity, CodeXml, House, Store, Swords, Users } from "lucide-react";
import { HEATBOARD_URL } from "./columns";

export type ProductId =
  | "pool"
  | "heatboard"
  | "boutique"
  | "chauffassistant"
  | "contenders"
  | "wiki"
  | "api"
  | "opensource"
  | "status";

export type ProductLogo = { image: string; size?: number } | { icon: LucideIcon };

export type ProductLink = { label: string; href: string };

export type Product = {
  name: string;
  logo: ProductLogo;
  summary: string;
  audience: string;
  links: ProductLink[];
};

export const CONTENDERS_URL = "https://contenders.chauffagistes-btc.fr/";
export const API_DOCS_URL = "https://api.chauffagistes-btc.fr/docs";

export const products: Record<ProductId, Product> = {
  pool: {
    name: "La pool",
    logo: { image: "/brand-icon-dark.png" },
    summary:
      "Une infrastructure de minage Bitcoin française, sans frais sur les blocs. Minez seul, en équipe vers une adresse commune, ou avec toute la communauté.",
    audience: "Tous les mineurs, seuls ou à plusieurs.",
    links: [
      { label: "Choisir un mode", href: "/pool/modes" },
      { label: "Statistiques", href: "/pool/stats" },
    ],
  },
  heatboard: {
    name: "Heatboard",
    logo: { image: "/tools/heatboard-icon-dark.png" },
    summary:
      "Le dashboard public de la pool. À partir d’une adresse Bitcoin, suivez chaque machine en direct : hashrate, shares, meilleure share et historique. La page se partage telle quelle avec tout un groupe.",
    audience: "Les mineurs de la pool, et les groupes qui suivent leur minage ensemble.",
    links: [{ label: "Ouvrir Heatboard", href: HEATBOARD_URL }],
  },
  boutique: {
    name: "Boutique de mineurs",
    logo: { icon: Store },
    summary:
      "Des mineurs achetés en lot et revendus à l’unité. Indiquez votre intérêt pendant le sondage d’un lot, sans rien payer, pour être prioritaire à l’ouverture des précommandes.",
    audience: "Ceux qui veulent s’équiper en machines.",
    links: [{ label: "Voir les lots", href: "https://miner-shop.chauffagistes-btc.fr/" }],
  },
  chauffassistant: {
    name: "ChauffAssistant",
    logo: { image: "/tools/chauffassistant-icon.png" },
    summary:
      "Une application à installer chez vous. Elle mesure la température de chaque pièce et pilote vos mineurs compatibles (Bitaxe, gamme Avalon, Braiins OS) selon vos consignes et vos horaires.",
    audience: "Ceux qui veulent se chauffer avec leurs mineurs.",
    links: [{ label: "Découvrir ChauffAssistant", href: "https://chauffassistant.chauffagistes-btc.fr/" }],
  },
  contenders: {
    name: "Hash Contenders",
    logo: { image: "/tools/contenders-icon-dark.png" },
    summary:
      "Des duels de minage. Deux mineurs, ou deux équipes, s’affrontent bloc après bloc : la meilleure share de chaque round retire un point de vie à l’adversaire. Les deux adversaires minent sur la pool des Chauffagistes. Pariez des hashcoins, une monnaie fictive et gratuite, sur l’issue des batailles.",
    audience: "Les mineurs qui aiment la compétition, et ceux qui viennent les regarder.",
    links: [{ label: "Voir les batailles", href: CONTENDERS_URL }],
  },
  wiki: {
    name: "Wiki",
    logo: { image: "/tools/wiki.png", size: 32 },
    summary:
      "Le fonctionnement de la pool, son infrastructure et un dictionnaire du minage expliqué simplement.",
    audience: "Les curieux et ceux qui débutent.",
    links: [{ label: "Lire le wiki", href: "https://learn.chauffagistes-btc.fr/" }],
  },
  api: {
    name: "API publique",
    logo: { icon: CodeXml },
    summary:
      "Les statistiques de la pool et de chaque adresse sont en accès libre. Un flux WebSocket diffuse chaque share en temps réel, avec reprise après une coupure.",
    audience: "Les développeurs et les créateurs d’outils.",
    links: [
      { label: "Documentation", href: API_DOCS_URL },
      { label: "Flux de shares", href: "https://github.com/Les-Chauffagistes/pool-api/blob/main/openapi.yaml" },
    ],
  },
  opensource: {
    name: "Open source",
    logo: { image: "/GitHub_Invertocat_Light.svg", size: 28 },
    summary:
      "La plupart de nos services sont publiés sur GitHub, avec des outils pour opérateurs de pool : inspecteur de block templates, outils ckpool, répartition des gains en solo.",
    audience: "Les développeurs et les opérateurs de pool.",
    links: [{ label: "Voir sur GitHub", href: "https://github.com/Les-Chauffagistes" }],
  },
  status: {
    name: "État des services",
    logo: { icon: Activity },
    summary: "La disponibilité de la pool et de nos services, pour vérifier en un coup d’œil que tout fonctionne.",
    audience: "Tout le monde, quand quelque chose semble ne pas marcher.",
    links: [{ label: "Voir l’état des services", href: "https://status.chauffagistes-btc.fr/" }],
  },
};

// Suit l’architecture de marque : la pool porte la marque mère, les applications
// ont leur propre identité, les services restent sous la marque Chauffagistes.
export const productGroups: { title: string; products: ProductId[] }[] = [
  { title: "Les Chauffagistes", products: ["pool"] },
  { title: "Applications", products: ["heatboard", "chauffassistant", "contenders"] },
  { title: "Services", products: ["boutique", "wiki", "api", "opensource", "status"] },
];

export type Audience = {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  examples: string[];
  products: ProductId[];
  cta: ProductLink;
};

export const audiences: Audience[] = [
  {
    id: "maison",
    title: "Je mine chez moi",
    icon: House,
    description: "Un ou quelques mineurs à la maison, pour tenter de trouver un bloc ou pour chauffer une pièce.",
    examples: [
      "Tenter le bloc en solo avec un petit mineur, sans faire tourner de node",
      "Chauffer une pièce et laisser ChauffAssistant piloter le mineur selon la température",
      "Suivre ses machines depuis son téléphone",
    ],
    products: ["pool", "chauffassistant", "heatboard", "boutique"],
    cta: { label: "Choisir un mode de minage", href: "/pool/modes" },
  },
  {
    id: "groupe",
    title: "Je mine avec d’autres",
    icon: Users,
    description:
      "Entre amis, en association, sur un serveur Discord ou avec les spectateurs d’un live : vous minez ensemble.",
    examples: [
      "Miner vers une adresse commune et répartir la récompense selon vos propres règles",
      "Organiser un événement de minage en direct, avec la page Heatboard du groupe à l’écran",
      "Rejoindre la pool communautaire, où la récompense suit le travail fourni par chacun",
    ],
    products: ["pool", "heatboard"],
    cta: { label: "Miner en équipe", href: "/pool/modes/team" },
  },
  {
    id: "defi",
    title: "J’aime la compétition",
    icon: Swords,
    description: "Vous voulez mesurer vos machines à celles des autres.",
    examples: [
      "Défier un autre mineur de la pool en duel de meilleure share, bloc après bloc",
      "Suivre les batailles en direct",
      "Parier des hashcoins, une monnaie fictive et gratuite, sur leur issue",
    ],
    products: ["contenders"],
    cta: { label: "Voir les batailles", href: CONTENDERS_URL },
  },
  {
    id: "dev",
    title: "Je développe",
    icon: CodeXml,
    description: "Vous voulez construire vos propres outils sur les données de la pool.",
    examples: [
      "Interroger les statistiques de la pool et de n’importe quelle adresse",
      "Recevoir chaque share en temps réel par WebSocket",
      "Lire et réutiliser le code de nos services",
    ],
    products: ["api", "opensource"],
    cta: { label: "Lire la documentation de l’API", href: API_DOCS_URL },
  },
];

export function isExternal(href: string) {
  return href.startsWith("https://");
}
