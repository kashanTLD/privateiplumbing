export type Service = {
  slug: string;
  name: string;
  summary: string;
  image: string;
  caseTitle?: string;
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

export type DetailField = {
  label: string;
  text: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  city: string;
  service: string;
  placeholder?: boolean;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};
