"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { HEATBOARD_URL } from "@/app/constants/columns";
import styles from "./navbar.module.css";

const links = [
    { label: "Pool", href: "/pool" },
    { label: "Stats", href: "/pool/stats" },
    { label: "Modes", href: "/pool/modes" },
    { label: "Outils", href: "/outils" },
    { label: "Dashboard", href: HEATBOARD_URL, external: true },
];

export default function Navbar() {
    const path = usePathname();

    return (
        <nav className={styles.nav}>
            <Link href="/" className={styles.home}>
                <Image
                    src="/brand-icon-round.png"
                    width={28}
                    height={28}
                    alt="Chauffagistes"
                />
            </Link>

            {links.map(link => {
                const isActive =
                    !link.external &&
                    (
                        (link.href === "/pool" && path === "/pool") ||
                        (link.href !== "/pool" && path.startsWith(link.href))
                    );

                return (
                    <Link
                        key={link.label}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        className={isActive ? `${styles.link} ${styles.active}` : styles.link}
                    >
                        {link.label}
                        {link.external && <ExternalLink size={12} />}
                    </Link>
                );
            })}
        </nav>
    );
}
