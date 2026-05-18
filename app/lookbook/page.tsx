'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SiteData } from '@/lib/types';

export default function LookbookPage() {
  const [data, setData] = useState<SiteData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/site-data')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      });
  }, []);

  if (loading) return null;
  if (!data) return null;

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream bg-opacity-95 backdrop-blur-sm border-b border-light-grey">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-black tracking-tight">
            {data.brandConfig.logoImage ? (
              <img src={data.brandConfig.logoImage} alt="Logo" className="h-8" />
            ) : (
              data.brandConfig.logoText || data.brandConfig.brandName
            )}
          </Link>
          <div className="flex gap-8 text-sm">
            <Link href="/lookbook" className="text-black hover:text-grey transition font-medium">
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

      <div className="mt-24"></div>

      {/* Editorial Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-6xl font-bold text-black mb-16 tracking-tight">
            Lookbook
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.lookbookPhotos.map((photo) => (
              <div key={photo.id} className="group">
                <div className="bg-light-grey aspect-square overflow-hidden mb-4">
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                </div>
                {photo.caption && (
                  <p className="text-sm text-grey">{photo.caption}</p>
                )}
              </div>
            ))}
          </div>

          {/* Products Grid */}
          {data.products.length > 0 && (
            <div className="mt-24">
              <h2 className="text-4xl font-bold text-black mb-12">
                Collection
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {data.products.map((product) => (
                  <div key={product.id} className="text-center group">
                    {product.image && (
                      <div className="bg-light-grey aspect-square mb-6 overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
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
            </div>
          )}
        </div>
      </section>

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
