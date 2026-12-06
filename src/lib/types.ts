export interface Fact {
  value: string;
  unit?: string;
  label: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface HeroProps {
  kicker: string;
  title: string;
  lede: string;
  facts: readonly Fact[];
  primary: Cta;
  secondary: Cta;
}

export interface SectionHeadProps {
  no: string;
  title: string;
  note?: string;
}

export interface WorkRowProps {
  index: number;
  title: string;
  result: string;
  tags: string[];
  href: string;
}

export interface PaperRowProps {
  year?: number;
  title: string;
  venue: string;
  href?: string;
}

export interface NoteCardProps {
  index: number;
  title: string;
  excerpt: string;
  href: string;
}

export interface LinkRowProps {
  platform: string;
  title: string;
  year?: number;
  href: string;
}
