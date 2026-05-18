'use client';

import { useEffect, useState } from 'react';
import { BrandConfig } from '@/lib/types';
import Link from 'next/link';

export default function BrandPage() {
  const [config, setConfig] = useState<BrandConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/site-data')
      .then((res) => res.json())
      .then((data) => {
        setConfig(data.brandConfig);
        setLoading(false);
      });
  }, []);

  async function handleSave() {
    if (!config) return;
    setSaving(true);
    try {
      await fetch('/api/admin/brand', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return null;
  if (!config) return null;

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-light-grey bg-white">
        <div className="max-w-4xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <Link href="/admin/dashboard" className="text-grey hover:text-black text-sm mb-2 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-black">Brand Settings</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white border border-light-grey p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Brand Name
            </label>
            <input
              type="text"
              value={config.brandName}
              onChange={(e) => setConfig({ ...config, brandName: e.target.value })}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Tagline
            </label>
            <input
              type="text"
              value={config.tagline}
              onChange={(e) => setConfig({ ...config, tagline: e.target.value })}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Logo Text (fallback if no image)
            </label>
            <input
              type="text"
              value={config.logoText || ''}
              onChange={(e) => setConfig({ ...config, logoText: e.target.value })}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Logo Image URL
            </label>
            <input
              type="text"
              value={config.logoImage || ''}
              onChange={(e) => setConfig({ ...config, logoImage: e.target.value })}
              placeholder="https://example.com/logo.png"
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-black mb-2">
                Primary Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={config.primaryColor}
                  onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                  className="w-12 h-10 cursor-pointer"
                />
                <input
                  type="text"
                  value={config.primaryColor}
                  onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                  className="flex-1 px-4 py-2 border border-light-grey focus:outline-none focus:border-black text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-2">
                Accent Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={config.accentColor}
                  onChange={(e) => setConfig({ ...config, accentColor: e.target.value })}
                  className="w-12 h-10 cursor-pointer"
                />
                <input
                  type="text"
                  value={config.accentColor}
                  onChange={(e) => setConfig({ ...config, accentColor: e.target.value })}
                  className="flex-1 px-4 py-2 border border-light-grey focus:outline-none focus:border-black text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-2">
                Background Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={config.backgroundColor}
                  onChange={(e) => setConfig({ ...config, backgroundColor: e.target.value })}
                  className="w-12 h-10 cursor-pointer"
                />
                <input
                  type="text"
                  value={config.backgroundColor}
                  onChange={(e) => setConfig({ ...config, backgroundColor: e.target.value })}
                  className="flex-1 px-4 py-2 border border-light-grey focus:outline-none focus:border-black text-sm"
                />
              </div>
            </div>
          </div>

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 text-sm">
              ✓ Brand settings saved successfully!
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
