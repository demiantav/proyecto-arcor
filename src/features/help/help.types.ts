export type HelpResourceKind = 'faq' | 'tutorial' | 'support' | 'reset';

export interface HelpResource {
  id: string;
  title: string;
  description: string;
  kind: HelpResourceKind;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
