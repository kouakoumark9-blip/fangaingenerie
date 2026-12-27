/**
 * Source unique de vérité pour toutes les informations de l'entreprise.
 *
 * ⚠️  Les éléments marqués `// TODO: valeur réelle` sont des VALEURS D'EXEMPLE
 *     NEUTRES. Ils ne doivent pas être publiés tels quels : remplacez-les par les
 *     chiffres réels, puis passez `confirmed` à `true` (cela retire la mention
 *     « valeur d'exemple » affichée sous l'indicateur).
 */

const digits = (value: string) => value.replace(/\D/g, "");

export const company = {
  name: "FANGA",
  legalName: "FANGA Ingénierie & Infrastructures Multitechniques",
  tagline: "Ingénierie & Infrastructures Multitechniques",
  fullName: "FANGA – Ingénierie & Infrastructures Multitechniques",
  /** Chemin du logo officiel déposé dans /public (ex. "/logo.svg"). Vide = marque provisoire. TODO: valeur réelle */
  logoSrc: "/logo.png",
  foundingYear: null as number | null, // TODO: valeur réelle (année de création)

  address: {
    street: "Rue L156, Cocody Angré",
    locality: "Abidjan",
    country: "Côte d’Ivoire",
    countryCode: "CI",
    landmark: "Non loin du complexe sportif",
    /** Coordonnées approximatives d'Angré pour la carte — TODO: valeur réelle (position exacte du siège) */
    mapCenter: { lat: 5.4035, lon: -3.9865 },
  },

  /** Numéros de l'affiche « Amplificateurs GSM », choisis pour tout le site. */
  phones: [
    { display: "+225 07 67 80 01 83", tel: "+2250767800183" },
    { display: "+225 07 57 09 06 37", tel: "+2250757090637" },
  ],

  /** Numéro WhatsApp : surchargeable via NEXT_PUBLIC_WHATSAPP (chiffres uniquement, indicatif inclus). */
  whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP || "2250767800183"),
  whatsappDisplay: "+225 07 67 80 01 83",

  email: "fangagroup2023@gmail.com",

  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "",
  },

  /** Fiche Google Business Profile. À défaut, recherche Google Maps sur l'adresse. */
  googleBusinessUrl:
    process.env.NEXT_PUBLIC_GBP_URL ||
    "https://www.google.com/maps/search/?api=1&query=FANGA+GROUP+Cocody+Angr%C3%A9+Abidjan",

  /** TODO: valeur réelle (horaires d'ouverture) */
  hours: [
    { days: "Lundi – Vendredi", time: "08h00 – 17h30" },
    { days: "Samedi", time: "08h00 – 13h00" },
    { days: "Dimanche", time: "Fermé" },
  ],

  serviceArea: "Abidjan et environs",
} as const;
