export interface BrandConfig {
  brandName: string;
  tagline: string;
  logoText?: string;
  logoImage?: string;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
}

export interface HeroSection {
  heading: string;
  subheading: string;
  backgroundImage?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image?: string;
  createdAt: string;
}

export interface LookbookPhoto {
  id: string;
  imageUrl: string;
  caption?: string;
  order: number;
  createdAt: string;
}

export interface AboutPage {
  heading: string;
  content: string;
  image?: string;
}

export interface ContactInfo {
  email?: string;
  instagram?: string;
  twitter?: string;
  tiktok?: string;
}

export interface SiteData {
  brandConfig: BrandConfig;
  heroSection: HeroSection;
  products: Product[];
  lookbookPhotos: LookbookPhoto[];
  aboutPage: AboutPage;
  contactInfo: ContactInfo;
}
