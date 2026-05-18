'use client';

import { useEffect, useState } from 'react';
import { HeroSection } from '@/lib/types';
import Link from 'next/link';

export default function HeroPage() {
  const [hero, setHero] = useState<HeroSection | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/site-data')
      .then((res) => res.json())
      .then((data) => {
        setHero(data.heroSection);
        setLoading(false);
      });
  }, []);

  async function handleSave() {
    if (!hero) return;
    setSaving(true);
    try {
      await fetch('/api/admin/hero', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(hero),
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return null;
  if (!hero) return null;

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-light-grey bg-white">
        <div className="max-w-4xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <Link href="/admin/dashboard" className="text-grey hover:text-black text-sm mb-2 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-black">Hero Section</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white border border-light-grey p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Main Heading
            </label>
            <input
              type="text"
              value={hero.heading}
              onChange={(e) => setHero({ ...hero, heading: e.target.value })}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Subheading
            </label>
            <input
              type="text"
              value={hero.subheading}
              onChange={(e) => setHero({ ...hero, subheading: e.target.value })}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Background Image URL
            </label>
            <input
              type="text"
              value={hero.backgroundImage || ''}
              onChange={(e) => setHero({ ...hero, backgroundImage: e.target.value })}
              placeholder="https://example.com/hero.jpg"
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
            {hero.backgroundImage && (
              <div className="mt-4 max-h-64 overflow-hidden rounded border border-light-grey">
                <img src={hero.backgroundImage} alt="Hero" className="w-full object-cover" />
              </div>
            )}
          </div>

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 text-sm">
              ✓ Hero section saved successfully!
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-black text-cream py-3 font-medium hover:bg-grey transition disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </main>
    </div>
  );
}
