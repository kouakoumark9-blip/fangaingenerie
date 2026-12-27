import type { ServiceId } from "./services";

/** Types de clients (roll-up) et domaines les plus utiles à chacun. */
export const sectors: { title: string; text: string; services: ServiceId[] }[] = [
  {
    "title": "Entreprises & PME",
    "text": "Réseau et Wi-Fi des bureaux, téléphonie IP, messagerie Microsoft 365 et sauvegarde des données.",
    "services": [
      "reseaux",
      "serveurs-cloud",
      "telecommunications"
    ]
  },
  {
    "title": "Institutions & administrations",
    "text": "Interconnexion des sites, contrôle d’accès aux bâtiments, audits et rédaction de cahiers des charges.",
    "services": [
      "conseil-audit",
      "reseaux",
      "securite-electronique"
    ]
  },
  {
    "title": "Hôtels & résidences",
    "text": "Wi-Fi des chambres et des espaces communs, gestion de la climatisation, vidéosurveillance et portails.",
    "services": [
      "reseaux",
      "domotique",
      "securite-electronique"
    ]
  },
  {
    "title": "Cliniques & établissements de santé",
    "text": "Alimentation secourue, suivi de température des réfrigérateurs et pharmacies, serveurs et sauvegarde.",
    "services": [
      "energie",
      "iot",
      "serveurs-cloud"
    ]
  },
  {
    "title": "Industries & sites de production",
    "text": "Distribution électrique, capteurs et supervision des machines, détection incendie et protection du site.",
    "services": [
      "iot",
      "energie",
      "securite-electronique"
    ]
  },
  {
    "title": "Commerces & réseaux de points de vente",
    "text": "Caméras et alarmes en magasin, liaisons entre points de vente, onduleurs pour les caisses.",
    "services": [
      "securite-electronique",
      "telecommunications",
      "energie"
    ]
  }
];
