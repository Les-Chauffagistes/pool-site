import { Navbar as CmnNavbar, type NavbarLink } from "@chauffagistes/cmn/ui";
import { HEATBOARD_URL } from "@/app/constants/columns";

const links: NavbarLink[] = [
    { label: "Pool", href: "/pool", exact: true },
    { label: "Stats", href: "/pool/stats" },
    { label: "Modes", href: "/pool/modes" },
    { label: "Outils", href: "/outils", collapse: "narrow" },
    { label: "Dashboard", href: HEATBOARD_URL, external: true, collapse: "mobile" },
];

export default function Navbar() {
    return <CmnNavbar logoSrc="/brand-icon-round.png" logoAlt="Chauffagistes, accueil" links={links} />;
}
