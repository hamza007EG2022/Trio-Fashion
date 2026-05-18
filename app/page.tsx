'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SiteData } from '@/lib/types';

export default function HomePage() {
  const [data, setData] = useState<SiteData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/site-data')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return null;
  if (!data) return null;

  const hero = data.heroSection;

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream bg-opacity-95 backdrop-blur-sm border-b border-light-grey">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="text-2xl font-bold text-black tracking-tight">
            {data.brandConfig.logoImage ? (
              <img src={data.brandConfig.logoImage} alt="Logo" className="h-8" />
            ) : (
              data.brandConfig.logoText || data.brandConfig.brandName
            )}
          </div>
          <div className="flex gap-8 text-sm">
            <Link href="/lookbook" className="text-black hover:text-grey transition">
              Lookbook
            </Link>
            <Link href="/about" className="text-black hover:text-grey transition">
              About
            </Link>
            <Link href="/contact" className="text-black hover:text-grey transition">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="h-screen bg-cover bg-center flex items-center justify-center relative mt-20"
        style={{
          backgroundImage: hero.backgroundImage
            ? `url(${hero.backgroundImage})`
            : undefined,
          backgroundColor: data.brandConfig.backgroundColor,
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1 className="text-7xl md:text-8xl font-bold text-white mb-6 leading-tight tracking-tight">
            {hero.heading}
          </h1>
          <p className="text-xl md:text-2xl text-white mb-12 font-light">
            {hero.subheading}
          </p>
          <Link
            href="/lookbook"
            className="inline-block bg-white text-black px-8 py-4 font-medium hover:bg-light-grey transition"
          >
            View Collection
          </Link>
        </div>
      </section>

      {/* Featured Products Preview */}
      {data.products.length > 0 && (
        <section className="bg-white border-t border-light-grey py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-black mb-16 text-center">
              Featured Pieces
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.products.slice(0, 3).map((product) => (
                <div key={product.id} className="text-center">
                  {product.image && (
                    <div className="bg-light-grey aspect-square mb-6 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      />
                    </div>
                  )}
                  <h3 className="text-lg font-medium text-black mb-2">
                    {product.name}
                  </h3>
                  <p className="text-grey text-sm mb-4">{product.description}</p>
                  <p className="text-lg font-bold text-black">${product.price}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link
                href="/lookbook"
                className="inline-block text-black border-b-2 border-black pb-1 hover:text-grey transition text-sm font-medium"
              >
                View All Products →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-black text-cream py-12 border-t border-grey">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="font-bold mb-4 text-lg">
                {data.brandConfig.brandName}
              </h3>
              <p className="text-grey text-sm">{data.brandConfig.tagline}</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Shop</h4>
              <ul className="text-sm text-grey space-y-2">
                <li>
                  <Link href="/lookbook" className="hover:text-cream transition">
                    Lookbook
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-cream transition">
                    About
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              {data.contactInfo.instagram && (
                <a
                  href={data.contactInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-grey hover:text-cream transition block mb-2"
                >
                  Instagram
                </a>
              )}
              {data.contactInfo.email && (
                <a
                  href={`mailto:${data.contactInfo.email}`}
                  className="text-sm text-grey hover:text-cream transition block"
                >
                  Email
                </a>
              )}
            </div>
          </div>
          <div className="border-t border-grey pt-6 text-center text-xs text-grey">
            <p>&copy; 2024 {data.brandConfig.brandName}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
