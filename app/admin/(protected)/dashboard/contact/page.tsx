'use client';

import { useEffect, useState } from 'react';
import { ContactInfo } from '@/lib/types';
import Link from 'next/link';

export default function ContactPage() {
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/site-data')
      .then((res) => res.json())
      .then((data) => {
        setContact(data.contactInfo);
        setLoading(false);
      });
  }, []);

  async function handleSave() {
    if (!contact) return;
    setSaving(true);
    try {
      await fetch('/api/admin/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact),
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return null;
  if (!contact) return null;

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-light-grey bg-white">
        <div className="max-w-4xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <Link href="/admin/dashboard" className="text-grey hover:text-black text-sm mb-2 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-black">Contact Info</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white border border-light-grey p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Email
            </label>
            <input
              type="email"
              value={contact.email || ''}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Instagram URL
            </label>
            <input
              type="text"
              value={contact.instagram || ''}
              onChange={(e) => setContact({ ...contact, instagram: e.target.value })}
              placeholder="https://instagram.com/yourhandle"
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Twitter URL
            </label>
            <input
              type="text"
              value={contact.twitter || ''}
              onChange={(e) => setContact({ ...contact, twitter: e.target.value })}
              placeholder="https://twitter.com/yourhandle"
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              TikTok URL
            </label>
            <input
              type="text"
              value={contact.tiktok || ''}
              onChange={(e) => setContact({ ...contact, tiktok: e.target.value })}
              placeholder="https://tiktok.com/@yourhandle"
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
          </div>

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 text-sm">
              ✓ Contact info saved successfully!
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
