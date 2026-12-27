/** Amplificateurs de signal GSM : informations reprises de l'affiche FANGA. */
export const gsm = {
  title: "Amplificateurs de signal GSM",
  href: "/amplificateurs-gsm/",
  projectType: "Amplificateur de signal GSM",
  technologies: ["2G", "3G", "4G", "5G"],
  intro:
    "Nous installons et mettons en service des amplificateurs de signal 2G, 3G, 4G et 5G dans les bâtiments et sur les sites où le téléphone capte mal.",
  steps: [
    { title: "Étude technique", items: ["Diagnostic de la couverture existante", "Mesure et analyse du signal", "Proposition d’une solution adaptée"] },
    { title: "Installation", items: ["Pose des antennes extérieure et intérieure", "Mise en place de l’amplificateur", "Câblage"] },
    { title: "Configuration et mise en service", items: ["Réglage et optimisation du signal", "Tests de couverture", "Validation de l’installation avec vous"] },
  ],
  benefits: [
    { title: "Appels", text: "Une meilleure réception, avec moins de coupures." },
    { title: "Internet mobile", text: "Une connexion plus rapide et plus stable." },
    { title: "Travail", text: "Des équipes joignables, sans sortir du bâtiment pour téléphoner." },
    { title: "Confort", text: "Le téléphone reste utilisable dans les pièces couvertes." },
  ],
  places: ["Bureaux et entreprises", "Hôtels et commerces", "Entrepôts et sites industriels", "Résidences et immeubles", "Zones à faible couverture"],
} as const;
