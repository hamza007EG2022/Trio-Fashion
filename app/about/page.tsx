'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SiteData } from '@/lib/types';

export default function AboutPage() {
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

  const about = data.aboutPage;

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
            <Link href="/lookbook" className="text-black hover:text-grey transition">
              Lookbook
            </Link>
            <Link href="/about" className="text-black hover:text-grey transition font-medium">
              About
            </Link>
            <Link href="/contact" className="text-black hover:text-grey transition">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      <div className="mt-24"></div>

      {/* About Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-6xl font-bold text-black mb-8 tracking-tight">
            {about.heading}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-black leading-relaxed whitespace-pre-wrap">
                {about.content}
              </p>
            </div>

            {about.image && (
              <div className="bg-light-grey aspect-square overflow-hidden">
                <img
                  src={about.image}
                  alt="About"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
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
