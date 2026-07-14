export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  situations: string[];
  icon: string;
  metaDescription: string;
}

export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}
