import { label } from "./labels.js";
/** Textes repris de index.html au commit 7710bdd. */

export const profile = {
  name: "Arsène Dissi Djine",
  wordmark: "ARSÈNE DJINE",
  role: "Consultant en analytique prédictive | Prévision de la demande | Python, SQL et Fabric",
  location: "Gatineau, Québec",
  lead: "Qui peut consulter une donnée financière? Comment savoir si un rapport reproduit fidèlement les montants à la source? Ces questions guident mon travail, de la gestion des accès dans Microsoft Fabric aux contrôles de qualité en SQL.",
  email: "systemdissi@hotmail.com",
  phoneDisplay: "873-655-5275",
  phoneTel: "+18736555275",
  github: "https://github.com/Arsene-3DA",
  githubLabel: "GitHub"
};

export const cases = [
  {
  "slug": "finance-connect",
  "tools": [
    "Next.js",
    "ASP.NET Core",
    "PostgreSQL"
  ],
  "summaryLabel": "Finance Connect OS · De la facture au grand livre",
  "text": "Je développe une plateforme comptable pour les cabinets canadiens. Le prototype local permet de suivre une facture fournisseur en dollars canadiens, du dossier client à son inscription au grand livre. La démonstration utilise des données fictives, hors taxes.",
  "demoTitle": "Parcours du prototype",
  "steps": [
    "Le comptable ouvre un dossier client et y rattache une facture. Chaque cabinet possède ses propres dossiers, utilisateurs et comptes.",
    "Des règles proposent une écriture en partie double. Après approbation humaine, la base vérifie l’équilibre entre débit et crédit avant la comptabilisation.",
    "L’onglet Activité indique qui a effectué chaque action et à quel moment. Pour corriger une écriture, un associé peut la contrepasser tout en conservant l’original.",
    "La mise en relation entre clients et professionnels constitue un chantier distinct du grand livre."
  ]
},
  {
    slug: "solydd",
    summaryLabel: "Solydd · Suivre les accès aux données",
    tools: ["SQL Server", "SharePoint", "Microsoft Fabric", "Power BI", "Entra ID", "KQL"],
    text: "J’ai centralisé les données de SQL Server et de SharePoint dans un Lakehouse Microsoft Fabric pour alimenter Power BI. J’ai géré les autorisations sur les vues avec des groupes Entra ID et analysé les journaux d’accès avec KQL.",
    demoTitle: "Démonstration KQL",
    demoNote: "Dans ce journal fictif, deux lectures refusées invitent à vérifier les droits du groupe Finance.",
    code: `datatable(Groupe:string, Action:string, Résultat:string)
[
  "Finance", "Lecture", "Refusé",
  "Finance", "Lecture", "Refusé",
  "BI",      "Lecture", "Autorisé"
]
| where Résultat == "Refusé"
| summarize Refus=count() by Groupe, Action`
  },
  {
    slug: "desjardins",
    summaryLabel: "Desjardins · Retrouver un écart de réconciliation",
    tools: ["SQL"],
    text: "J’ai automatisé les tests de qualité et comparé les données sources aux données transformées avant leur mise en production. J’ai aussi documenté leur parcours pour les audits financiers.",
    demoTitle: "Démonstration SQL",
    demoNote: "Le lot fictif A contient deux écritures de 60 et 40 dollars. Le contrôle signale les 5 dollars manquants dans le total transformé.",
    code: `WITH ecritures AS (
  SELECT * FROM (VALUES ('A', 60), ('A', 40)) v(lot, montant)
), rapport AS (
  SELECT 'A' AS lot, 95 AS total
)
SELECT e.lot, SUM(e.montant) - r.total AS ecart
FROM ecritures e JOIN rapport r ON e.lot = r.lot
GROUP BY e.lot, r.total
HAVING SUM(e.montant) <> r.total;`
  },
  {
    slug: "frequentis",
    summaryLabel: "Frequentis · Reprendre un flux interrompu",
    tools: [],
    text: "J’ai configuré le routage et les règles de filtrage du VPN site à site entre le réseau local et Azure pour autoriser uniquement les flux nécessaires aux applications. En soutien de niveaux 2 et 3, j’ai croisé les tests de connectivité LAN/WAN avec les journaux de connexion de Microsoft Entra ID pour distinguer les pannes réseau des échecs d’authentification à Teams. J’ai mis en œuvre des stratégies de sauvegarde et des plans de reprise après sinistre pour restaurer les données et reprendre les traitements.",
    demoTitle: "Scénario illustratif",
    steps: [
      "Une alerte indique que le chargement attendu à 8 h est absent.",
      "Consulter le journal du traitement et identifier le dernier lot complet.",
      "Restaurer la sauvegarde dans un environnement de vérification et rejouer le lot interrompu.",
      "Comparer les volumes et les totaux à la source, vérifier les doublons, puis reprendre les traitements."
    ]
  }
];

export const projects = [
  {
  "slug": "finance-connect",
  "title": "Finance Connect OS · De la facture au grand livre",
  "text": "Je développe une plateforme comptable pour les cabinets canadiens. Le prototype local permet de suivre une facture fournisseur en dollars canadiens, du dossier client à son inscription au grand livre. La démonstration utilise des données fictives, hors taxes.",
  "tools": [
    "Next.js",
    "ASP.NET Core",
    "PostgreSQL"
  ],
  "url": "https://github.com/Arsene-3DA/Finance_connect",
  "link": "Explorer Finance Connect sur GitHub ↗"
},
  {
    slug: "shopping-data",
    title: "Analyser des données de commerce avec Microsoft Fabric",
    tools: ["Microsoft Fabric", "Lakehouse"],
    text: "Commandes et produits en CSV, avis clients en JSON et journaux web constituent les jeux de données de cet atelier. Les notebooks Silver et Gold illustrent les étapes de transformation du Lakehouse.",
    url: "https://github.com/Arsene-3DA/Shopping_Data",
    link: "Explorer Shopping_Data sur GitHub ↗"
  },
  {
    slug: "entrepot",
    title: "Réunir les données CRM et ERP",
    tools: ["CRM", "ERP", "SQL"],
    text: "Ce projet d’entrepôt de données rassemble deux sources métier. La procédure SQL de chargement de la couche Bronze constitue le point d’entrée pour comprendre l’alimentation de l’entrepôt.",
    url: "https://github.com/Arsene-3DA/Data_Projet_Warehouse",
    link: "Explorer Data_Projet_Warehouse sur GitHub ↗"
  },
  {
    slug: "fincorp",
    title: "Concevoir un lac de données réglementaires sur GCP",
    tools: ["GCP", "Cloud Storage", "BigQuery"],
    text: "Le schéma d’architecture de Fincorp décrit le parcours envisagé pour des données de l’OSFI, depuis Cloud Storage jusqu’au tableau de bord, en passant par les couches Bronze, Silver et Gold dans BigQuery.",
    url: "https://github.com/Arsene-3DA/-fincorp-data-platform",
    link: "Explorer -fincorp-data-platform sur GitHub ↗"
  },
  {
    slug: "films",
    title: "Interroger un catalogue de films en SQL",
    tools: ["SQL", "Python"],
    text: "Un carnet d’exercices SQL part de questions sur les films, comme la recherche du coût de remplacement le plus bas. Le dépôt inclut également un script Python de connexion à la base de données.",
    url: "https://github.com/Arsene-3DA/Data_Projet",
    link: "Explorer Data_Projet sur GitHub ↗"
  }
];

export const parcours = [
  {
    "when": "Nov. 2024 – aujourd’hui · La Vallée-de-la-Gatineau, Québec · Sur site · Indépendant",
    "title": "Centre de services scolaire au Cœur-des-Vallées",
    "text": "Enseignant suppléant au primaire et au secondaire",
    "points": [
      "Lors d’un remplacement, je m’appuie sur la planification de l’enseignant titulaire et je l’adapte au rythme du groupe. En fin de période, je lui transmets ce qui a été réalisé et les points à reprendre.",
      "Pour expliquer une intégrale, je commence par l’aire sous une courbe, puis je guide les élèves vers le calcul et la vérification du résultat.",
      "Pour expliquer un algorithme de tri, je propose aux élèves de classer une courte liste à la main. Ils prédisent quel élément va changer de place, puis comparent leur raisonnement à ce que fait le programme."
    ]
  },
  {
    "when": "Nov. 2023 – janv. 2026 · Montréal · À distance · Freelance",
    "title": "Solydd",
    "text": "Spécialiste en ingénierie de données | Microsoft Fabric et Azure",
    "points": [],
    "groups": [
      [
        "Automatisation du suivi RH avec Microsoft 365",
        [
          "Ma contribution a été de relier SharePoint, Power Automate et Outlook. Lorsqu’un employé soumettait une demande, le responsable recevait une notification pour l’approuver. L’équipe RH pouvait voir les demandes en attente dans SharePoint.",
          "Avec l’équipe RH, j’ai contribué à l’application de saisie du temps des employés sur site et créé les tableaux de bord Power BI pour suivre les heures déclarées et les demandes.",
          "Sur les sites SharePoint que j’ai configurés, les vues étaient adaptées au travail de chaque équipe. Les groupes Microsoft Entra ID limitaient les accès selon les responsabilités."
        ]
      ],
      [
        "Modernisation et sécurité des données avec Microsoft Fabric",
        [
          "Nous avons ramené le traitement quotidien d’environ cinq heures à une heure. Les données de SQL Server et de SharePoint étaient réunies dans un lakehouse Microsoft Fabric, puis transformées pour alimenter Power BI.",
          "Mon rôle couvrait la mise en production des pipelines et des notebooks Spark ainsi que l’automatisation du déploiement de l’infrastructure. La documentation des dépendances aidait l’équipe à identifier les traitements à vérifier après une modification.",
          "J’analysais les journaux d’accès avec KQL dans Azure Log Analytics et j’examinais les alertes de Microsoft Defender pour repérer les activités suspectes."
        ]
      ]
    ],
    "media": [
      "architecture-m365-fabric",
      "Architecture Microsoft 365 et Fabric — vue illustrative"
    ]
  },
  {
    "when": "Juin 2020 – mai 2023 · Montréal · À distance · CDD à temps plein",
    "title": "Desjardins",
    "text": "Spécialiste en ingénierie des données | Sécurité, qualité et traçabilité des données financières",
    "points": [
      "Chez Desjardins, j’ai automatisé les contrôles de qualité des pipelines de données financières pour que l’équipe puisse repérer les anomalies avant la mise en production.",
      "Pour vérifier la fiabilité des données utilisées par le centre des opérations de sécurité (SOC), je comparais les données d’origine aux résultats des transformations afin de cibler le traitement à examiner.",
      "J’ai défini les règles de traitement et documenté le parcours des données, de la source à la destination, pour expliquer les résultats lors d’un audit financier."
    ],
    "media": [
      "controle-qualite-sql",
      "Contrôle qualité en SQL — démonstration personnelle sur un lot fictif de 1 000 événements, dont 998 acceptés et 2 rejets justifiés."
    ],
    "github": true
  },
  {
    "when": "Janv. – mai 2020 · Montréal, Québec · À distance · Stage",
    "title": "Desjardins",
    "text": "Stagiaire analyste-développeur",
    "points": [
      "Durant mon stage chez Desjardins, j’ai contribué au développement de microservices en Java avec Spring Boot. Ce travail a éveillé mon intérêt pour la façon dont les applications échangent et traitent les données.",
      "Après mon stage, j’ai rejoint l’équipe d’ingénierie des données chez Desjardins. J’y ai automatisé des contrôles de qualité pour comparer les données sources aux données transformées et repérer les écarts avant la mise en production."
    ]
  },
  {
    "when": "Janv. – août 2019 · Gatineau · Sur site · Stage",
    "title": "Frequentis",
    "text": "Stagiaire en administration infonuagique",
    "points": [
      "Mon rôle était de sécuriser les échanges dont dépendaient les traitements automatisés. J’ai configuré le routage du VPN entre le réseau local et Azure, puis limité les connexions de chaque application aux destinations et aux ports nécessaires.",
      "J’ai contribué aux sauvegardes et au plan de reprise après sinistre pour permettre à l’équipe de restaurer les données et de relancer un traitement à partir d’un état connu.",
      "En soutien de niveaux 2 et 3, je croisais les tests réseau avec les journaux de connexion de Microsoft Entra ID pour localiser les problèmes d’accès à Teams et orienter la correction."
    ]
  },
  {
    "when": "Janv. 2015 – sept. 2018 · Suisse · À distance · CDD à temps plein",
    "title": "Secrets de Data",
    "text": "Développeur d’applications web",
    "points": [
      "Au sein de l’équipe de développement, je concevais et maintenais des formulaires web en C# avec .NET. Les règles de gestion permettaient aux utilisateurs de corriger les erreurs avant l’enregistrement.",
      "J’écrivais les requêtes SQL permettant de retrouver une information, de la modifier à l’écran et d’enregistrer la mise à jour.",
      "Je reproduisais les anomalies signalées par les utilisateurs pour en identifier la cause et vérifier les correctifs. Avant chaque livraison, je testais les nouvelles fonctionnalités et les parcours existants."
    ]
  }
];

export const skillGroups = [
  { title: "Données et analytique", items: "SQL Server, Microsoft Fabric, OneLake, Lakehouse, Warehouse, Power BI, Airflow et dbt" },
  { title: "Sécurité et surveillance", items: "Microsoft Sentinel, Defender XDR, Entra ID, Azure Log Analytics, KQL, Palo Alto et Fortinet" },
  { title: "Développement et exploitation", items: "Python, Java, C#, PowerShell, GitHub, Terraform, Docker et Windows Server" },
  { title: "Applications métier", items: "Dynamics 365, SharePoint, Teams, Power Apps et Excel" },
  { title: "Outils d’IA", items: "Codex, Claude Code et Grok" }
];

export const formation = [
  { title: "Baccalauréat en génie informatique", detail: "Université du Québec en Outaouais · Gatineau" },
  { title: "Génie logiciel", detail: "Collège communautaire du Nouveau-Brunswick" },
  { title: "Microsoft · SC-200", detail: "Analyste des opérations de sécurité associé" }
];

export const toolNetwork = {
  title: "Mon environnement de travail",
  description: "SQL Server, Python et Power BI pour les données. GitHub, Docker et Terraform pour le développement et le déploiement.",
  file: "assets/reseau-outils.svg"
};

export function getCase(slug) {
  return cases.find((item) => item.slug === slug) || null;
}

export function getProject(slug) {
  return projects.find((item) => item.slug === slug) || null;
}

export function pageMeta(route) {
  const base = `${profile.name} | ${profile.role}`;
  if (route.view === "cas") {
    const item = route.slug ? getCase(route.slug) : null;
    return { title: `${item ? item.summaryLabel : label("Études de cas")} | ${profile.name}`, description: item?.text || cases[0].text };
  }
  if (route.view === "projet") {
    const item = getProject(route.slug);
    return { title: `${item ? item.title : label("Projets GitHub")} | ${profile.name}`, description: item?.text || projects[0].text };
  }
  if (route.view === "projets") return { title: `${label("Projets GitHub")} | ${profile.name}`, description: projects[0].text };
  if (route.view === "outils") return { title: `${label("Outils")} | ${profile.name}`, description: toolNetwork.description };
  if (route.view === "parcours") return { title: `${label("Parcours")} | ${profile.name}`, description: parcours[1].text };
  if (route.view === "contact") return { title: `Contact | ${profile.name}`, description: `${profile.email}, ${profile.phoneDisplay}` };
  if (route.view === "introuvable") return { title: `${label("Page introuvable")} | ${profile.name}`, description: label("Cette adresse ne correspond à aucune page du portfolio.") };
  return { title: base, description: profile.lead };
}
