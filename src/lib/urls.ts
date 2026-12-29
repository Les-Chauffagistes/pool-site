export const PROD_DOMAIN = "chauffagistes-btc.fr";

/** Domaine de base de l'environnement (prod par défaut, ex. staging.chauffagistes-btc.fr en staging). */
export function baseDomain(): string {
    const value =
        typeof window !== "undefined"
            ? window.__CONFIG__?.BASE_DOMAIN
            : process.env.BASE_DOMAIN;
    return value || PROD_DOMAIN;
}

export const isProduction = () => baseDomain() === PROD_DOMAIN;

/**
 * URL d'un produit du réseau : productUrl("contenders") -> https://contenders.<domaine>/
 * Sans sous-domaine, renvoie le site principal. `path` est ajouté tel quel.
 */
export function productUrl(subdomain?: string, path = "/"): string {
    const host = subdomain ? `${subdomain}.${baseDomain()}` : baseDomain();
    return `https://${host}${path}`;
}
