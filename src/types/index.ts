export interface NavItem {
  label: string;
  href: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  phoneTel: string;
  whatsappUrl: string;
  address: string;
  hours: string;
  responseTime: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  eyebrow: string;
  headline: string;
  description: string;
  items: FaqItem[];
}

export type FaqPageKey = "home" | "contact" | "services";

export interface SiteLabels {
  learnMore: string;
  viewAllServices: string;
  serviceBenefits: string;
  serviceProcess: string;
  otherServices: string;
  complementaryServices: string;
  requestQuote: string;
  getQuote: string;
  navigation: string;
  contact: string;
  services: string;
  contactInformation: string;
  email: string;
  phone: string;
  address: string;
  hours: string;
  responseTime: string;
  serviceArea: string;
  zones: string;
  teamPhotoPlaceholder: string;
}

export interface ContactFormContent {
  headline: string;
  description: string;
  successMessage: string;
  errorMessage: string;
  nameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  addressLabel: string;
  serviceLabel: string;
  servicePlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  submittingLabel: string;
  sendAnotherLabel: string;
  privacyConsentLabel: string;
  privacyConsentLinkLabel: string;
  privacyConsentSuffix: string;
  privacyConsentError: string;
}

export interface SiteLegal {
  companyName: string;
  displayName: string;
  publicationEmail: string;
  copyright: string;
  privacyPolicyLabel: string;
  termsLabel: string;
  cookiesPolicyLabel: string;
  privacyPolicyUrl: string;
  termsUrl: string;
  cookiesPolicyUrl: string;
  legalNotice: string;
}

export interface ServiceArea {
  base: string;
  summary: string;
  clientTypes: string[];
  coverage: string;
}

export interface ReviewItem {
  quote: string;
  author: string;
  location: string;
  service: string;
}

export interface ReviewsContent {
  eyebrow: string;
  headline: string;
  description: string;
  footerNote?: string;
  items: ReviewItem[];
}

export interface TrustSignal {
  title: string;
  description: string;
}

export interface ServicesPageContent {
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
  };
  pillars: {
    eyebrow: string;
    headline: string;
    description: string;
  };
  complementary: {
    eyebrow: string;
    headline: string;
    description: string;
  };
  trust: {
    eyebrow: string;
    headline: string;
    items: TrustSignal[];
  };
}

export interface SupportingService {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  parentSlug: string;
  order: number;
}

export interface SiteContent {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  url: string;
  footerTagline: string;
  serviceArea: ServiceArea;
  contact: ContactInfo;
  social: {
    linkedin: string;
    facebook: string;
    instagram: string;
  };
  navigation: NavItem[];
  cta: {
    primary: string;
    secondary: string;
  };
  trustChips: string[];
  labels: SiteLabels;
  legal: SiteLegal;
  cookieConsent: {
    message: string;
    acceptLabel: string;
    essentialLabel: string;
    customizeLabel: string;
  };
  reviews: ReviewsContent;
  trustBar: Array<{ label: string; detail: string }>;
  home: {
    hero: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
    };
    stats: Array<{ value: string; label: string }>;
    features: {
      eyebrow: string;
      headline: string;
      items: Array<{ title: string; description: string }>;
    };
    servicesPreview: {
      eyebrow: string;
      headline: string;
      description: string;
    };
    showcase: {
      eyebrow: string;
      headline: string;
      description: string;
    };
    serviceTags: string[];
    cta: {
      headline: string;
      description: string;
      button: string;
      note: string;
    };
    inlineCta: {
      headline: string;
      description: string;
      primaryLabel: string;
      secondaryLabel: string;
    };
  };
  about: {
    hero: {
      eyebrow: string;
      headline: string;
      subheadline: string;
    };
    story: {
      headline: string;
      paragraphs: string[];
    };
    values: {
      headline: string;
      items: Array<{ title: string; description: string }>;
    };
  };
  servicesPage: ServicesPageContent;
  contactPage: {
    hero: {
      eyebrow: string;
      headline: string;
      subheadline: string;
    };
    form: ContactFormContent;
  };
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ZoneServiceOffer {
  title: string;
  description: string;
  href: string;
}

export interface ZonePage {
  slug: string;
  name: string;
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
  };
  intro: string;
  localHighlight: string;
  reassurance: {
    headline: string;
    paragraphs: string[];
  };
  services: {
    eyebrow: string;
    headline: string;
    items: ZoneServiceOffer[];
  };
  faq?: FaqContent;
  cta: {
    headline: string;
    description: string;
    button: string;
  };
  relatedPages: Array<{ label: string; href: string }>;
}

export interface ServiceGeneveBenefit {
  title: string;
  description: string;
}

export interface ServiceGeneveLanding {
  slug: string;
  relatedServiceSlug: string;
  contactServiceParam: string;
  title: string;
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
  };
  intro: string;
  localContext: string;
  benefits: {
    eyebrow: string;
    headline: string;
    items: ServiceGeneveBenefit[];
  };
  process: {
    eyebrow: string;
    headline: string;
    steps: ServiceProcessStep[];
  };
  faq: {
    eyebrow: string;
    headline: string;
    description: string;
    items: FaqItem[];
  };
  cta: {
    headline: string;
    description: string;
    button: string;
  };
  relatedPages: Array<{ label: string; href: string }>;
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  featured: boolean;
  order: number;
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
  };
  overview: string;
  benefits: string[];
  process: ServiceProcessStep[];
  cta: {
    headline: string;
    description: string;
    button: string;
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  service?: string;
  message: string;
}

export type ContactFormStatus = "idle" | "submitting" | "success" | "error";
