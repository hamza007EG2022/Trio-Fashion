import fs from 'fs';
import path from 'path';
import { SiteData } from './types';

const DATA_FILE = path.join(process.cwd(), 'data', 'site-data.json');

const DEFAULT_DATA: SiteData = {
  brandConfig: {
    brandName: 'TRIO-Fashion',
    tagline: 'Premium Streetwear Collection',
    logoText: 'TRIO',
    primaryColor: '#1a1a1a',
    accentColor: '#9e9e9e',
    backgroundColor: '#faf8f3',
  },
  heroSection: {
    heading: 'Minimalist Luxury',
    subheading: 'Curated Streetwear for the Modern Era',
    backgroundImage: 'https://images.unsplash.com/photo-1552872865-d542a08b3cc2?w=1920&h=1080&fit=crop',
  },
  products: [
    {
      id: '1',
      name: 'Essential Oversized Tee',
      price: 85,
      description: 'Premium cotton oversized t-shirt',
      category: 'Tops',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Tailored Cargo Pants',
      price: 165,
      description: 'Precision-cut cargo pants with minimal branding',
      category: 'Bottoms',
      image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400&h=500&fit=crop',
      createdAt: new Date().toISOString(),
    },
  ],
  lookbookPhotos: [
    {
      id: '1',
      imageUrl: 'https://images.unsplash.com/photo-1525887657519-b21cda221dd0?w=600&h=800&fit=crop',
      caption: 'Lookbook Spring 2024',
      order: 1,
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=800&fit=crop',
      caption: 'Editorial Shot',
      order: 2,
      createdAt: new Date().toISOString(),
    },
  ],
  aboutPage: {
    heading: 'About TRIO-Fashion',
    content: 'We believe in minimalist design with maximum impact. Each piece is crafted with precision and attention to detail.',
    image: 'https://images.unsplash.com/photo-1556821552-9f6db051dcc7?w=800&h=600&fit=crop',
  },
  contactInfo: {
    email: 'hello@triofashion.com',
    instagram: 'https://instagram.com/triofashion',
  },
};

export function ensureDataDir() {
  const dir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function initializeData() {
  ensureDataDir();
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_DATA, null, 2));
  }
}

export function getData(): SiteData {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      initializeData();
    }
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data file:', error);
    return DEFAULT_DATA;
  }
}

export function updateData(updates: Partial<SiteData>) {
  ensureDataDir();
  const current = getData();
  const updated = { ...current, ...updates };
  fs.writeFileSync(DATA_FILE, JSON.stringify(updated, null, 2));
  return updated;
}
