import legalMeta from "@/content/legal.json";
import { getSiteContent } from "@/lib/content";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface LegalPageContent {
  title: string;
  description: string;
  sections: LegalSection[];
}

export function getLegalOperator() {
  return legalMeta.operator;
}

export function getLegalLastUpdated() {
  return legalMeta.lastUpdated;
}

function formatOperatorAddress() {
  const op = getLegalOperator();
  if (op.streetAddress && op.postalCode) {
    return `${op.streetAddress}, ${op.postalCode} ${op.city}, ${op.country}`;
  }
  return `${op.city}, ${op.country} (adresse postale complète en cours de confirmation)`;
}

function formatOperatorUid() {
  const op = getLegalOperator();
  return op.uid?.trim() ? op.uid : "En cours d'attribution";
}

function operatorLines() {
  return {
    fullAddress: formatOperatorAddress(),
    displayAddress: formatOperatorAddress(),
    uid: formatOperatorUid(),
  };
}

export function getPrivacyPolicyContent(): LegalPageContent {
  const site = getSiteContent();
  const op = getLegalOperator();
  const { fullAddress } = operatorLines();

  return {
    title: "Politique de confidentialité",
    description:
      "Informations sur le traitement des données personnelles par Fortiva Services, conformément à la loi fédérale suisse sur la protection des données (nLPD) et, le cas échéant, au RGPD.",
    sections: [
      {
        heading: "1. Responsable du traitement",
        paragraphs: [
          `Le responsable du traitement des données collectées via le site ${op.website} est :`,
          `${op.legalName} (${op.tradeName})\n${fullAddress}\nE-mail : ${op.email}\nTéléphone : ${op.phone}`,
          `Contact protection des données : ${op.dataProtectionContact}`,
        ],
      },
      {
        heading: "2. Données que nous collectons",
        paragraphs: [
          "Nous collectons uniquement les données nécessaires à la gestion de vos demandes et à l'exploitation du site :",
        ],
        list: [
          "Données transmises via le formulaire de contact : nom, e-mail, téléphone, adresse d'intervention, service concerné (optionnel), description du projet, et consentement à la politique de confidentialité.",
          "Données techniques minimales liées à la navigation : journaux serveur (adresse IP, date/heure, pages consultées) pour la sécurité et le bon fonctionnement du site.",
          "Préférence de consentement cookies enregistrée localement dans votre navigateur (localStorage).",
        ],
      },
      {
        heading: "3. Finalités et bases légales",
        paragraphs: [
          "Vos données sont traitées pour les finalités suivantes :",
        ],
        list: [
          "Répondre à vos demandes de devis ou d'information (exécution de mesures précontractuelles et intérêt légitime).",
          "Assurer la sécurité, la maintenance et l'amélioration du site (intérêt légitime).",
          "Respecter nos obligations légales en Suisse, le cas échéant.",
        ],
      },
      {
        heading: "4. Durée de conservation",
        paragraphs: [
          "Les messages reçus via le formulaire de contact sont conservés le temps nécessaire au traitement de votre demande, puis archivés ou supprimés conformément à nos obligations légales et à notre intérêt légitime de gestion commerciale (généralement jusqu'à 24 mois sauf obligation contraire).",
          "Les journaux techniques sont conservés pour une durée limitée, proportionnée aux besoins de sécurité.",
        ],
      },
      {
        heading: "5. Destinataires et transferts",
        paragraphs: [
          `Les données sont traitées par ${op.tradeName} et peuvent être transmises à des prestataires techniques strictement nécessaires :`,
          "Nous ne vendons pas vos données. Aucun transfert à des fins publicitaires n'est effectué sans consentement.",
          "Si un prestataire est situé à l'étranger, nous veillons à ce que des garanties appropriées soient en place conformément à la nLPD.",
        ],
        list: [
          `Hébergement du site : ${op.hostingProvider}, ${op.hostingAddress}.`,
          "Envoi des messages du formulaire de contact : Resend Inc. (prestataire d'envoi d'e-mails transactionnels), États-Unis — uniquement pour la transmission de votre demande à info@fortivaservices.com.",
        ],
      },
      {
        heading: "6. Cookies et traceurs",
        paragraphs: [
          "Le site n'utilise actuellement pas d'outils d'analyse ou de publicité tiers. Seuls des mécanismes strictement nécessaires au fonctionnement et à l'enregistrement de votre choix cookie sont utilisés.",
          "Pour le détail, consultez notre Politique cookies.",
        ],
      },
      {
        heading: "7. Vos droits",
        paragraphs: [
          "Conformément à la nLPD (et au RGPD si applicable), vous disposez des droits suivants :",
        ],
        list: [
          "Droit d'accès à vos données personnelles.",
          "Droit de rectification des données inexactes.",
          "Droit de suppression, sous réserve des obligations légales de conservation.",
          "Droit de vous opposer à un traitement fondé sur l'intérêt légitime.",
          "Droit de retirer votre consentement à tout moment, sans affecter la licéité du traitement antérieur.",
          "Droit d'introduire une réclamation auprès du Préposé fédéral à la protection des données et à la transparence (PFPDT), Feldeggweg 1, 3003 Berne, Suisse — www.edoeb.admin.ch.",
        ],
      },
      {
        heading: "8. Sécurité",
        paragraphs: [
          `${site.name} met en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre l'accès non autorisé, la perte ou l'altération.`,
        ],
      },
      {
        heading: "9. Modifications",
        paragraphs: [
          "Nous pouvons mettre à jour la présente politique pour refléter des évolutions légales ou techniques. La date de dernière mise à jour figure en haut de cette page.",
        ],
      },
    ],
  };
}

export function getLegalNoticeContent(): LegalPageContent {
  const op = getLegalOperator();
  const { fullAddress, uid } = operatorLines();

  return {
    title: "Mentions légales",
    description:
      "Informations légales relatives à l'exploitation du site Fortiva Services, conformément aux exigences suisses en matière d'identification de l'éditeur.",
    sections: [
      {
        heading: "1. Éditeur du site",
        paragraphs: [
          `${op.tradeName}`,
          `${op.legalName}`,
          `Forme juridique : ${op.legalForm}`,
          `Numéro UID : ${uid}`,
          `${fullAddress}`,
          `E-mail : ${op.email}`,
          `Téléphone : ${op.phone}`,
        ],
      },
      {
        heading: "2. Responsable de la publication",
        paragraphs: [
          `${op.responsiblePerson}`,
          `Contact : ${op.email}`,
        ],
      },
      {
        heading: "3. Activité",
        paragraphs: [
          "Fortiva Services est une entreprise de services basée à Genève, spécialisée en déménagement, transport de marchandises, nettoyage et rénovation pour particuliers et professionnels dans le canton de Genève et la région lémanique.",
        ],
      },
      {
        heading: "4. Hébergement",
        paragraphs: [
          `Hébergeur : ${op.hostingProvider}`,
          `${op.hostingAddress}`,
        ],
      },
      {
        heading: "5. Propriété intellectuelle",
        paragraphs: [
          "L'ensemble des contenus du site (textes, visuels, logo, structure) est protégé par le droit d'auteur. Toute reproduction ou utilisation non autorisée est interdite sans accord préalable écrit de Fortiva Services.",
          "Certaines photographies illustratives proviennent de banques d'images tierces (Unsplash) et restent la propriété de leurs auteurs respectifs, utilisées conformément à leurs licences.",
        ],
      },
      {
        heading: "6. Limitation de responsabilité",
        paragraphs: [
          "Fortiva Services s'efforce d'assurer l'exactitude des informations publiées. Toutefois, le site est fourni à titre informatif ; nous déclinons toute responsabilité pour les dommages indirects liés à l'utilisation du site ou à des informations incomplètes, sauf faute lourde ou intentionnelle.",
          "Les liens vers des sites tiers n'engagent pas la responsabilité de Fortiva Services quant à leur contenu.",
        ],
      },
      {
        heading: "7. Droit applicable",
        paragraphs: [
          "Le présent site et les présentes mentions légales sont soumis au droit suisse. Le for juridique est, sous réserve de dispositions légales impératives, celui du canton de Genève.",
        ],
      },
      {
        heading: "8. Contact",
        paragraphs: [
          `Pour toute question relative au site ou à son contenu : ${op.email} · ${op.phone}`,
        ],
      },
    ],
  };
}

export function getCookiePolicyContent(): LegalPageContent {
  const op = getLegalOperator();

  return {
    title: "Politique cookies",
    description:
      "Informations sur l'utilisation des cookies et technologies similaires sur le site Fortiva Services.",
    sections: [
      {
        heading: "1. Qu'est-ce qu'un cookie ?",
        paragraphs: [
          "Un cookie est un petit fichier texte enregistré sur votre terminal lors de la visite d'un site. Des technologies similaires (comme le localStorage) peuvent également servir à mémoriser vos préférences.",
        ],
      },
      {
        heading: "2. Cookies utilisés sur ce site",
        paragraphs: [
          "À ce jour, le site Fortiva Services n'utilise pas de cookies d'analyse (Google Analytics, etc.) ni de cookies publicitaires.",
        ],
        list: [
          "Cookies / stockage strictement nécessaires : mémorisation de votre choix concernant la bannière cookies (localStorage, clé « fortiva-cookie-consent »). Durée : 12 mois.",
          "Cookies techniques de session liés au fonctionnement du site et à sa sécurité, le cas échéant.",
        ],
      },
      {
        heading: "3. Cookies non essentiels",
        paragraphs: [
          "Aucun cookie non essentiel n'est déposé sans votre consentement. Si des outils d'analyse ou de mesure d'audience venaient à être intégrés ultérieurement, ils ne seraient activés qu'après votre accord explicite via la bannière cookies.",
        ],
      },
      {
        heading: "4. Services tiers intégrés",
        paragraphs: [
          "Le site n'intègre actuellement pas de lecteurs vidéo, cartes interactives ou widgets sociaux susceptibles de déposer des cookies tiers.",
          "Des images illustratives peuvent être chargées depuis des CDN externes (Unsplash) sans dépôt de cookie traceur à des fins publicitaires.",
        ],
      },
      {
        heading: "5. Gérer vos préférences",
        paragraphs: [
          "Lors de votre première visite, une bannière vous permet d'accepter uniquement les cookies essentiels ou de consulter cette page pour plus de détails.",
          "Vous pouvez à tout moment supprimer les données stockées via les paramètres de votre navigateur.",
        ],
      },
      {
        heading: "6. Contact",
        paragraphs: [
          `Pour toute question : ${op.email}`,
        ],
      },
    ],
  };
}
