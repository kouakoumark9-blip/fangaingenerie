/**
 * TODO: valeur réelle — les intitulés viennent du roll-up FANGA ; les textes explicatifs sont rédigés de façon générale.
 * À relire : retirer ce que l'entreprise ne réalise pas.
 */
export const services =[
  {
    "id": "reseaux",
    "title": "Infrastructures IT & réseaux",
    "pitch": "Câblage, fibre, Wi-Fi et interconnexion de sites.",
    "intro": "Nous installons le réseau informatique de vos bureaux et de vos sites : câblage, baies de brassage, commutateurs, bornes Wi-Fi et liaisons entre agences.",
    "details": [
      "L’étude part du nombre de postes, de téléphones, de caméras et de bornes Wi-Fi à raccorder. Nous relevons l’existant, puis nous établissons le plan de câblage et la liste du matériel, avec une réserve pour les ajouts futurs.",
      "Le réseau est ensuite découpé en VLAN. Le Wi-Fi des visiteurs n’a pas accès aux données de l’entreprise et la téléphonie est prioritaire sur le reste du trafic."
    ],
    "scope": [
      {
        "title": "Études et conception réseau",
        "text": "Relevé du site, plan du réseau et choix des équipements selon vos usages."
      },
      {
        "title": "Câblage cuivre et fibre optique",
        "text": "Pose des câbles, baies et prises, avec repérage de chaque liaison."
      },
      {
        "title": "Réseaux LAN/WAN, VLAN, QoS",
        "text": "Séparation des usages et priorité aux flux sensibles, comme la voix."
      },
      {
        "title": "Wi-Fi professionnel et interconnexion de sites",
        "text": "Bornes positionnées après relevé, liaisons sécurisées entre sites."
      }
    ],
    "faq": [
      {
        "q": "Pouvez-vous reprendre un réseau existant ?",
        "a": "Oui. Nous commençons par un relevé de l’existant pour garder ce qui peut l’être et corriger le reste."
      },
      {
        "q": "Cuivre ou fibre optique ?",
        "a": "Le cuivre convient en général aux postes, la fibre aux longues distances et aux liaisons principales. L’étude précise le bon choix."
      },
      {
        "q": "Pourquoi mon Wi-Fi ne couvre-t-il pas tout le bâtiment ?",
        "a": "Les murs, la distance et l’emplacement des bornes jouent beaucoup. Un relevé sur place permet de positionner les bornes correctement."
      }
    ],
    "image": "/services/reseaux.webp",
    "imageAlt": "Technicien installant un équipement dans une baie réseau"
  },
  {
    "id": "serveurs-cloud",
    "title": "Systèmes, serveurs & cloud",
    "pitch": "Serveurs, virtualisation, sauvegarde et cloud.",
    "intro": "Nous installons et administrons les serveurs de l’entreprise, sur place ou dans le cloud, et nous mettons en place la sauvegarde de vos données.",
    "details": [
      "Le bon choix dépend de vos applications, de votre connexion et de votre budget : serveur dans vos locaux, cloud, ou un mélange des deux. Nous comparons ces options avec vous avant d’installer quoi que ce soit.",
      "La sauvegarde est prévue dès le début du projet, avec un essai de restauration pour vérifier que les copies sont utilisables."
    ],
    "scope": [
      {
        "title": "Serveurs Windows et Linux",
        "text": "Installation, configuration des accès et mises à jour."
      },
      {
        "title": "Virtualisation (VMware, Hyper-V)",
        "text": "Plusieurs serveurs sur une même machine, plus simples à gérer et à restaurer."
      },
      {
        "title": "Stockage et sauvegarde (NAS, RAID)",
        "text": "Des données protégées contre la panne d’un disque et sauvegardées régulièrement."
      },
      {
        "title": "Microsoft 365, Azure, AWS",
        "text": "Messagerie, partage de fichiers et hébergement dans le cloud."
      },
      {
        "title": "Bases de données et applications",
        "text": "Mise en place et exploitation des outils dont dépend votre activité."
      }
    ],
    "faq": [
      {
        "q": "Faut-il garder un serveur sur place ou passer au cloud ?",
        "a": "Cela dépend de vos applications et de la qualité de votre connexion. Une solution mixte est souvent possible."
      },
      {
        "q": "Le RAID remplace-t-il une sauvegarde ?",
        "a": "Non. Le RAID protège de la panne d’un disque, pas d’un effacement, d’un virus ou d’un sinistre. Il faut les deux."
      },
      {
        "q": "Pouvez-vous migrer nos messageries ?",
        "a": "Oui, la migration vers Microsoft 365 fait partie de ce service. Elle se prépare pour limiter l’interruption."
      }
    ],
    "image": "/services/serveurs-cloud.webp",
    "imageAlt": "Informaticienne avec un ordinateur portable dans une salle de serveurs"
  },
  {
    "id": "telecommunications",
    "title": "Télécommunications & connectivité",
    "pitch": "Téléphonie IP, liaisons radio, fibre et Starlink.",
    "intro": "Nous installons votre téléphonie d’entreprise et votre accès Internet : standard IP, amplification du signal mobile, liaisons radio, fibre et Starlink.",
    "details": [
      "La téléphonie IP utilise votre réseau informatique : un seul câblage, des postes faciles à déplacer et un accueil vocal que vous pouvez faire évoluer.",
      "Quand la fibre n’arrive pas jusqu’au site, une liaison radio ou un accès satellite peut prendre le relais. Ces accès servent aussi de secours si la connexion principale tombe."
    ],
    "scope": [
      {
        "title": "Téléphonie IP (IPBX, VoIP, centres d’appels)",
        "text": "Standard, postes et accueil vocal sur votre réseau informatique."
      },
      {
        "title": "Amplification GSM (2G, 3G, 4G, 5G)",
        "text": "Un meilleur signal mobile dans les zones mal couvertes de vos bâtiments."
      },
      {
        "title": "Liaisons radio PTP / PTMP",
        "text": "Relier deux bâtiments, ou plusieurs, sans tirer de câble."
      },
      {
        "title": "Internet haut débit (fibre, Starlink)",
        "text": "Raccordement et intégration de votre accès, avec une solution de secours si besoin."
      },
      {
        "title": "Interconnexion multisite",
        "text": "Téléphonie et données partagées entre vos agences."
      }
    ],
    "faq": [
      {
        "q": "Peut-on garder nos numéros actuels ?",
        "a": "C’est souvent possible, selon votre opérateur. Nous le vérifions pendant l’étude."
      },
      {
        "q": "Le signal mobile est mauvais dans nos bureaux, que faire ?",
        "a": "Un relevé du signal permet de voir si une amplification GSM est adaptée, dans le respect des règles applicables."
      },
      {
        "q": "Une liaison radio suffit-elle entre deux bâtiments ?",
        "a": "Souvent oui, si les deux points se voient sans obstacle. Une visite le confirme."
      }
    ],
    "image": "/services/telecommunications.webp",
    "imageAlt": "Conseillère en centre d’appels équipée d’un micro-casque"
  },
  {
    "id": "securite-electronique",
    "title": "Sécurité électronique",
    "pitch": "Caméras, contrôle d’accès, alarmes et détection.",
    "intro": "Nous équipons bureaux, commerces, entrepôts et résidences en caméras, contrôle d’accès, alarmes et détection incendie.",
    "details": [
      "Nous visitons le site pour repérer les accès, les zones de stockage, les caisses et les parkings. L’emplacement et le nombre de caméras et de détecteurs sont fixés à partir de ce relevé.",
      "L’alarme, le contrôle d’accès et la vidéo peuvent être reliés : une porte forcée déclenche l’alarme et affiche la caméra correspondante. Une alimentation de secours peut être prévue pour les coupures de courant."
    ],
    "scope": [
      {
        "title": "Vidéosurveillance (IP, analogique, PTZ)",
        "text": "Caméras fixes ou motorisées, enregistrement et consultation à distance."
      },
      {
        "title": "Contrôle d’accès (biométrique, RFID, facial)",
        "text": "Gestion des droits d’accès par personne, par porte et par horaire."
      },
      {
        "title": "Alarmes anti-intrusion",
        "text": "Détection des ouvertures et des mouvements, avec alerte immédiate."
      },
      {
        "title": "Détection incendie, gaz et inondation",
        "text": "Détecteurs, centrale et sirènes, avec report d’alarme."
      },
      {
        "title": "Barrières levantes, tourniquets, portails",
        "text": "Gestion des entrées de véhicules et de piétons."
      },
      {
        "title": "Clôtures électriques",
        "text": "Protection dissuasive du périmètre de votre site."
      }
    ],
    "faq": [
      {
        "q": "Puis-je voir mes caméras depuis mon téléphone ?",
        "a": "Oui, si le site dispose d’une connexion Internet. L’accès est protégé et réservé aux personnes que vous désignez."
      },
      {
        "q": "Combien de temps les images sont-elles conservées ?",
        "a": "Cela dépend du nombre de caméras et de la capacité de stockage. La durée se fixe avec vous, dans le respect de la réglementation."
      },
      {
        "q": "Peut-on réutiliser des caméras analogiques ?",
        "a": "Souvent oui, avec un enregistreur compatible. Nous vérifions leur état avant de vous conseiller."
      }
    ],
    "image": "/services/securite-electronique.webp",
    "imageAlt": "Deux caméras de vidéosurveillance fixées sur un mât"
  },
  {
    "id": "domotique",
    "title": "Domotique & bâtiments intelligents",
    "pitch": "Éclairage, climatisation et ouvertures pilotés.",
    "intro": "Nous automatisons l’éclairage, la climatisation, les portails et les volets, dans une villa comme dans un immeuble de bureaux.",
    "details": [
      "Quelques exemples : la climatisation se réduit quand une salle est vide, l’éclairage extérieur s’allume à la tombée du jour, les volets se ferment à la mise sous alarme.",
      "Les commandes murales restent en place. Le téléphone ou l’écran central s’y ajoutent, ils ne les remplacent pas."
    ],
    "scope": [
      {
        "title": "Automatisation de l’éclairage",
        "text": "Allumage selon la présence, l’heure ou la lumière du jour."
      },
      {
        "title": "Gestion de la climatisation et de la ventilation",
        "text": "La bonne température dans les pièces occupées, aux heures utiles."
      },
      {
        "title": "Motorisation (portails, volets, stores)",
        "text": "Ouverture et fermeture par télécommande, téléphone ou programmation."
      },
      {
        "title": "Scénarios et commande à distance",
        "text": "Extinction et fermeture générales, réglages enregistrés, pilotage par téléphone."
      },
      {
        "title": "Gestion technique du bâtiment (GTB)",
        "text": "Une vue centrale sur les équipements d’un immeuble ou d’un site."
      }
    ],
    "faq": [
      {
        "q": "Peut-on équiper un bâtiment déjà construit ?",
        "a": "Oui. Des solutions sans fil limitent les travaux. En construction neuve, il vaut mieux le prévoir dès les plans."
      },
      {
        "q": "Que se passe-t-il sans Internet ?",
        "a": "Selon la solution choisie, les commandes locales continuent de fonctionner. C’est un point que nous étudions avec vous."
      },
      {
        "q": "Peut-on commencer par une seule pièce ?",
        "a": "Oui, l’installation peut être prévue pour évoluer par étapes."
      }
    ],
    "image": "/services/domotique.webp",
    "imageAlt": "Intérieur moderne avec éclairage intégré et salon ouvert"
  },
  {
    "id": "iot",
    "title": "IoT & solutions connectées",
    "pitch": "Capteurs, supervision et alertes à distance.",
    "intro": "Nous posons des capteurs de température, d’humidité ou de niveau, et nous configurons les alertes et les écrans de suivi.",
    "details": [
      "Les usages les plus courants sont le suivi des chambres froides, des locaux techniques, des cuves et des groupes électrogènes. Les mesures sont enregistrées et consultables à distance.",
      "Nous définissons avec vous les points à mesurer, les seuils d’alerte et les personnes à prévenir."
    ],
    "scope": [
      {
        "title": "Capteurs et objets connectés",
        "text": "Choix et pose des capteurs adaptés à ce que vous devez mesurer."
      },
      {
        "title": "Surveillance (température, humidité, etc.)",
        "text": "Suivi continu d’une chambre froide, d’un local serveur ou d’un entrepôt."
      },
      {
        "title": "Collecte et transmission de données",
        "text": "Des mesures centralisées, même depuis un site éloigné."
      },
      {
        "title": "Supervision et alertes à distance",
        "text": "Écran de suivi et message en cas de dépassement de seuil."
      },
      {
        "title": "Automatisation de processus",
        "text": "Mise en marche ou arrêt d’un équipement selon une mesure."
      }
    ],
    "faq": [
      {
        "q": "Faut-il une connexion Internet sur le site ?",
        "a": "Pas toujours. Le réseau mobile ou une liaison radio peut transmettre les mesures."
      },
      {
        "q": "Comment suis-je alerté ?",
        "a": "Le canal dépend de la solution retenue, par exemple un message ou un e-mail. Il se choisit avec vous."
      },
      {
        "q": "Peut-on ajouter des capteurs plus tard ?",
        "a": "Oui, l’installation peut être dimensionnée pour accueillir d’autres points de mesure."
      }
    ],
    "image": "/services/iot.webp",
    "imageAlt": "Femme consultant des données sur un ordinateur portable"
  },
  {
    "id": "energie",
    "title": "Énergie & installations électriques",
    "pitch": "Solaire, onduleurs, tableaux et distribution.",
    "intro": "Nous réalisons vos installations électriques et solaires : tableaux, protections, mise à la terre, onduleurs, batteries et panneaux photovoltaïques.",
    "details": [
      "Nous établissons un bilan de puissance : équipements à alimenter, consommation et durée d’utilisation par jour. Il sert à dimensionner les panneaux, les batteries et les onduleurs.",
      "Les équipements prioritaires, comme les serveurs, la sécurité ou le froid, peuvent être placés sur un circuit secouru. Les protections et la mise à la terre sont vérifiées, pour la sécurité des personnes et du matériel."
    ],
    "scope": [
      {
        "title": "Solutions solaires (photovoltaïque, hybrides)",
        "text": "Production solaire seule ou combinée au réseau et aux batteries."
      },
      {
        "title": "Onduleurs UPS et batteries",
        "text": "Vos équipements sensibles restent alimentés pendant une coupure."
      },
      {
        "title": "Distribution et protection électrique",
        "text": "Des circuits bien répartis et des protections adaptées aux charges."
      },
      {
        "title": "Tableaux électriques et mise à la terre",
        "text": "Création, rénovation et repérage, pour la sécurité des personnes et du matériel."
      },
      {
        "title": "Continuité et sécurisation de l’alimentation",
        "text": "Circuits secourus pour les équipements prioritaires."
      }
    ],
    "faq": [
      {
        "q": "Le solaire peut-il alimenter tout mon bâtiment ?",
        "a": "Cela dépend de votre consommation, de la surface disponible et des batteries. Le bilan de puissance donne la réponse."
      },
      {
        "q": "Quelle différence entre onduleur et groupe électrogène ?",
        "a": "L’onduleur prend le relais immédiatement, pour une durée limitée. Le groupe met un peu de temps à démarrer mais tient plus longtemps."
      },
      {
        "q": "Pouvez-vous rénover un ancien tableau ?",
        "a": "Oui, après contrôle de l’installation et des charges raccordées."
      }
    ],
    "image": "/services/energie.webp",
    "imageAlt": "Électricien en casque jaune devant un boîtier électrique"
  },
  {
    "id": "conseil-audit",
    "title": "Conseil, audit & ingénierie",
    "pitch": "Audits, études, cahiers des charges et pilotage.",
    "intro": "Nous auditons vos installations, préparons les plans et cahiers des charges, et suivons les travaux pour votre compte.",
    "details": [
      "L’audit donne un inventaire des équipements, la liste des défauts constatés et un ordre de priorité pour les travaux. Le rapport vous appartient, même si vous confiez les travaux à une autre entreprise.",
      "Pour un projet neuf, nous préparons les plans et le cahier des charges, puis nous suivons les intervenants jusqu’à la réception."
    ],
    "scope": [
      {
        "title": "Audit des infrastructures et systèmes",
        "text": "Un état des lieux clair, avec les points à corriger par priorité."
      },
      {
        "title": "Études de faisabilité et dimensionnement",
        "text": "Calculs et comparaison des solutions avant achat."
      },
      {
        "title": "Conception d’architectures techniques",
        "text": "Des schémas complets qui montrent comment les systèmes s’articulent."
      },
      {
        "title": "Cahiers des charges et plans d’implantation",
        "text": "Les documents nécessaires pour consulter et installer."
      },
      {
        "title": "Assistance à maîtrise d’ouvrage",
        "text": "Suivi technique des entreprises pour le compte du client."
      },
      {
        "title": "Pilotage de projets d’intégration",
        "text": "Coordination des travaux, du planning et de la réception."
      }
    ],
    "faq": [
      {
        "q": "Peut-on commander un audit seul ?",
        "a": "Oui, l’étude peut être demandée sans les travaux."
      },
      {
        "q": "À quel moment vous contacter pour une construction ?",
        "a": "Dès les plans si possible : passages de câbles, locaux techniques et alimentation se prévoient tôt."
      },
      {
        "q": "Que faut-il fournir pour démarrer ?",
        "a": "Une description du besoin, l’adresse du site et les plans existants, si vous en avez."
      }
    ],
    "image": "/services/conseil-audit.webp",
    "imageAlt": "Équipe en réunion de travail autour d’une table"
  }
] as const;

export type Service = (typeof services)[number];
export type ServiceId = Service["id"];

/** Intitulés utilisés comme valeurs du formulaire (enum Zod). */
export const projectTypes = [
  "Infrastructures IT & réseaux",
  "Systèmes, serveurs & cloud",
  "Télécommunications & connectivité",
  "Amplificateur de signal GSM",
  "Sécurité électronique",
  "Domotique & bâtiments intelligents",
  "IoT & solutions connectées",
  "Énergie & installations électriques",
  "Conseil, audit & ingénierie",
  "Maintenance et services techniques"
] as const;

export type ProjectType = (typeof projectTypes)[number];

/** Services de maintenance (roll-up). */
export const maintenance = [
  { title: "Maintenance préventive et corrective", text: "Visites planifiées de contrôle et d’entretien, dépannage et remplacement des pièces défectueuses." },
  { title: "Contrats de maintenance (SLA)", text: "Équipements couverts, fréquence des visites et délais d’intervention fixés par écrit." },
  { title: "Assistance sur site et à distance", text: "Prise en main à distance quand c’est possible, déplacement d’un technicien sinon." },
  { title: "Formation des utilisateurs", text: "Prise en main des équipements installés et conduite à tenir en cas d’incident." },
] as const;
