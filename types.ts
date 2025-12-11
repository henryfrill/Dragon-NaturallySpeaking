export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
}

export interface SiteContent {
  phone: string;
  phoneDisplay: string;
  disclaimer: string;
  services: ServiceItem[];
  blogPosts: BlogPost[];
}
