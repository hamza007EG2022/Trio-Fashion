'use client';

import { useEffect, useState } from 'react';
import { AboutPage } from '@/lib/types';
import Link from 'next/link';

export default function AboutPageEditor() {
  const [about, setAbout] = useState<AboutPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/site-data')
      .then((res) => res.json())
      .then((data) => {
        setAbout(data.aboutPage);
        setLoading(false);
      });
  }, []);

  async function handleSave() {
    if (!about) return;
    setSaving(true);
    try {
      await fetch('/api/admin/about', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(about),
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return null;
  if (!about) return null;

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-light-grey bg-white">
        <div className="max-w-4xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <Link href="/admin/dashboard" className="text-grey hover:text-black text-sm mb-2 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-black">About Page</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white border border-light-grey p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Heading
            </label>
            <input
              type="text"
              value={about.heading}
              onChange={(e) => setAbout({ ...about, heading: e.target.value })}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Content
            </label>
            <textarea
              value={about.content}
              onChange={(e) => setAbout({ ...about, content: e.target.value })}
              rows={6}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Image URL
            </label>
            <input
              type="text"
              value={about.image || ''}
              onChange={(e) => setAbout({ ...about, image: e.target.value })}
              placeholder="https://example.com/about.jpg"
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
            {about.image && (
              <div className="mt-4 max-h-64 overflow-hidden rounded border border-light-grey">
                <img src={about.image} alt="About" className="w-full object-cover" />
              </div>
            )}
          </div>

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 text-sm">
              ✓ About page saved successfully!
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
