"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import Code from "@/app/components/Code";
import { HEATBOARD_URL } from "@/app/constants/columns";

export const STRATUM_URL = "stratum+tcp://chauffagistes-pool.fr:3333";

// bech32 (bc1…, minuscules) ou legacy / P2SH (1… / 3…, base58). Vérification de forme
// seulement : Heatboard dira si l'adresse a déjà miné sur la pool.
const BTC_ADDRESS = /^(bc1[02-9ac-hj-np-z]{11,87}|[13][1-9A-HJ-NP-Za-km-z]{25,34})$/;

function boardUrl(address: string) {
    return `${HEATBOARD_URL}/board/${encodeURIComponent(address)}/workers`;
}

function inviteMessage(address: string) {
    return [
        "On mine ensemble sur la pool des Chauffagistes !",
        "",
        `URL stratum : ${STRATUM_URL}`,
        `Utilisateur : ${address}.votre_pseudo`,
        "Mot de passe : X",
        "",
        "Remplacez votre_pseudo par un nom de votre choix, en lettres et chiffres, sans espace.",
        `Suivez le groupe sur Heatboard : ${boardUrl(address)}`,
    ].join("\n");
}

const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid rgba(255, 255, 255, 0.15)",
    background: "rgba(0, 0, 0, 0.3)",
    color: "var(--text-main)",
    fontFamily: "monospace",
    fontSize: "0.9rem",
};

const linkStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "8px 16px",
    borderRadius: 999,
    background: "var(--accent)",
    color: "#000",
    fontWeight: 700,
    fontSize: "0.9rem",
    width: "fit-content",
};

function CopyMessage({ text }: Readonly<{ text: string }>) {
    const [copied, setCopied] = useState(false);

    return (
        <div style={{ position: "relative" }}>
            <pre style={{
                margin: 0,
                padding: "12px 44px 12px 12px",
                borderRadius: 10,
                background: "rgba(0, 0, 0, 0.3)",
                color: "var(--text-muted)",
                fontSize: "0.8rem",
                lineHeight: 1.5,
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
            }}>{text}</pre>
            <button
                type="button"
                aria-label="Copier le message"
                onClick={async () => {
                    await navigator.clipboard.writeText(text);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                }}
                style={{ position: "absolute", top: 10, right: 10, background: "transparent", border: "none", color: "white" }}
            >
                {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
        </div>
    );
}

// Bloc affiché sous la configuration d'un mode : la suite du parcours une fois le mineur lancé.
export default function NextStep({ mode }: Readonly<{ mode: "solo" | "team" }>) {
    const [input, setInput] = useState("");
    const address = input.trim();
    const valid = BTC_ADDRESS.test(address);
    const team = mode === "team";

    return (
        <div style={{
            marginTop: 28,
            paddingTop: 24,
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            flexDirection: "column",
            gap: 14,
        }}>
            <h3>{team ? "Étape suivante : inviter votre groupe" : "Étape suivante : vérifier votre mineur"}</h3>
            <p>
                {team
                    ? "Entrez l’adresse Bitcoin commune pour obtenir la page Heatboard du groupe et le message à envoyer aux participants."
                    : "Une fois lancé, votre mineur apparaît sur Heatboard en quelques minutes. Entrez l’adresse Bitcoin utilisée dans le champ User."}
            </p>

            <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                    {team ? "Adresse Bitcoin du groupe" : "Votre adresse Bitcoin"}
                </span>
                <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="bc1q…"
                    spellCheck={false}
                    autoComplete="off"
                    aria-invalid={address !== "" && !valid}
                    style={inputStyle}
                />
            </label>
            {address !== "" && !valid && (
                <p style={{ color: "#ff8f8f", fontSize: "0.85rem" }}>Cette adresse Bitcoin ne semble pas valide.</p>
            )}

            {valid && !team && (
                <a href={boardUrl(address)} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                    Voir mes machines sur Heatboard
                    <ExternalLink size={14} aria-hidden="true" />
                </a>
            )}

            {valid && team && (
                <>
                    <h4>Page du groupe</h4>
                    <p>
                        Chaque machine du groupe y apparaît avec son hashrate, mis à jour chaque minute.
                        Partagez-la, ou affichez-la pendant un live.
                    </p>
                    <Code>{boardUrl(address)}</Code>
                    <a href={boardUrl(address)} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                        Ouvrir la page du groupe
                        <ExternalLink size={14} aria-hidden="true" />
                    </a>

                    <h4 style={{ marginTop: 8 }}>Message pour les participants</h4>
                    <CopyMessage text={inviteMessage(address)} />
                </>
            )}
        </div>
    );
}
