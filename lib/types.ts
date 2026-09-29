export type Service = {
  name: string;
  summary: string;
  image: string;
  caseTitle?: string;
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
  name: string;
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
