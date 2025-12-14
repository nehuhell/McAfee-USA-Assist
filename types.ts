export interface PageMeta {
  name: string;
  path: string;
  titleTemplate: string;
  descriptionTemplate: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  slug: string;
  keywords: string[];
}

export interface BlogPost {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
  keywords: string[];
  imageUrl: string;
  imageAlt: string;
  relatedServices: string[]; // Paths to related service pages
}
