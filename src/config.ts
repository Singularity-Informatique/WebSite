/* ---------------------------------------------------------------------------
 * CONFIGURATION DU SITE — SINGULARITY
 * ---------------------------------------------------------------------------
 * Toutes les informations à compléter avant la publication sont
 * centralisées dans ce fichier. Consultez le README (section
 * « Informations à compléter ») pour la liste exhaustive.
 * ------------------------------------------------------------------------- */

export interface SiteConfig {
  name: string;
  /** Slogan : une entrée par ligne affichée (pied de page). */
  signature: string[];
  /** Nom et prénom de l'entrepreneur individuel (identité de l'éditeur). */
  ownerName: string;
  /** Adresse professionnelle complète (numéro, rue, code postal, commune). */
  address: string;
  /** Numéro SIRET (14 chiffres). */
  siret: string;
  email: string;
  phone: string;
  zone: string;
  hours: string;
}

export const SITE: SiteConfig = {
  name: "Singularity-informatique",
  signature: [
    "Un Numérique Responsable.",
    "L'éthique Comme Fondation.",
    "La Sécurité Par Conception.",
  ],

  /* Mentions légales : identité civile et adresse de l'entrepreneur
   * individuel. À renseigner avant publication ; laissées vides, elles
   * s'affichent en « À compléter » sur les pages légales (aucune donnée
   * n'est inventée). */
  ownerName: "",
  address: "",

  /* SIRET de l'établissement (source : annuaire des entreprises). */
  siret: "109 721 324 00019",

  /* Adresse e-mail de contact, utilisée par le lien mailto: et le
   * formulaire de contact. Le badge « À compléter » du pied de page ne
   * s'affiche que si la valeur se termine par « .example ». */
  email: "contact@singularity-informatique.fr",

  phone: "06 26 54 42 63",
  zone: "Vendée Ouest & Finistère Sud",
  hours: "Intervention sur demande",
} as const;

/** Indique si l'adresse e-mail est encore l'espace réservé. */
export const isEmailPlaceholder = SITE.email.endsWith(".example");
