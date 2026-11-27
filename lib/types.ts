export type Service = {
  slug: string;
  name: string;
  summary: string;
  image: string;
  caseTitle?: string;
  /** Optional SEO title for the service detail page. */
  metaTitle?: string;
  /** Optional SEO description for the service detail page. */
  metaDescription?: string;
  /** Signs and clues that often open this case. */
  evidence: readonly string[];
  /** How we investigate and diagnose. */
  investigation: string;
  /** How the case is typically closed. */
  solution: string;
};

export type CaseFile = {
  number: string;
  title: string;
  service: string;
  case: string;
  evidence: readonly string[];
  investigation: string;
  solution: string;
  placeholder: boolean;
};

export type RecentCaseSection = {
  heading: string;
  paragraphs: readonly string[];
};

export type RecentCase = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  author: string;
  /** Optional related service or contact path when no full article exists. */
  href?: string;
  /** Intro paragraph shown under the title on the article page. */
  lede?: string;
  sections?: readonly RecentCaseSection[];
  closing?: string;
};

export type BlogPostSection = {
  heading: string;
  paragraphs?: readonly string[];
  table?: {
    headers: readonly string[];
    rows: readonly (readonly string[])[];
  };
};

export type BlogInlineImage = {
  src: string;
  alt: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image: string;
  imageAlt: string;
  /** Intro paragraph shown under the title on the article page. */
  lede?: string;
  /** Ordered pool of mid-article images (one shown after every two prose paragraphs). */
  inlineImages?: readonly BlogInlineImage[];
  sections: readonly BlogPostSection[];
  closing?: string;
  /** Optional SEO overrides used by managed (scheduled) posts. */
  metaTitle?: string;
  metaDescription?: string;
};

export type WhyPoint = {
  step: string;
  title: string;
  text: string;
};

export type ServiceArea = {
  slug: string;
  name: string;
  summary: string;
  lat: number;
  lng: number;
};

/** Long-form block on a service×area page (heading + 1–2 paragraphs, optional image). */
export type ServiceAreaContentSection = {
  id: string;
  eyebrow?: string;
  heading: string;
  paragraphs: readonly string[];
  image?: string;
  imageAlt?: string;
};

/** Mid-page or closing CTA block for a service×area page. */
export type ServiceAreaCta = {
  eyebrow?: string;
  heading: string;
  text: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

/** Unique copy for `/services/{service}/{area}` pages. */
export type ServiceAreaPageContent = {
  title: string;
  eyebrow: string;
  summary: string;
  caseTitle?: string;
  servingNote: string;
  evidenceHeading: string;
  evidence: readonly string[];
  investigationHeading: string;
  investigation: string;
  solutionHeading: string;
  solution: string;
  /** At least three editorial sections with optional imagery. */
  sections: readonly ServiceAreaContentSection[];
  faqs: {
    eyebrow: string;
    title: string;
    lede?: string;
    items: readonly FaqItem[];
  };
  whyChooseUs: {
    eyebrow: string;
    title: string;
    lede?: string;
    points: readonly WhyPoint[];
  };
  /** Heading + paragraphs — rendered immediately after the Case close section. */
  callNow: {
    heading: string;
    paragraphs: readonly string[];
    image: string;
    imageAlt?: string;
  };
  /** Local coverage block — rendered after Direct line with a focused jurisdiction map. */
  ourServiceArea: {
    eyebrow?: string;
    heading: string;
    paragraphs: readonly string[];
  };
  /** Heading + paragraphs — rendered after The difference / before FAQs. */
  whyChooseUsSummary: {
    heading: string;
    paragraphs: readonly string[];
    image: string;
    imageAlt?: string;
  };
  /** First CTA — typically after the case triad. */
  ctaPrimary: ServiceAreaCta;
  /** Second CTA — typically before nearby areas / end of page. */
  ctaSecondary: ServiceAreaCta;
  nearbyEyebrow: string;
  nearbyTitle: string;
  backLabel: string;
  metaTitle: string;
  metaDescription: string;
};

export type DetailField = {
  label: string;
  text: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  city?: string;
  service?: string;
  placeholder?: boolean;
  /** Set only when the customer stated a score. */
  rating?: number;
  when?: string;
  href?: string;
  note?: string;
  featured?: boolean;
  localGuide?: boolean;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};
