'use client';

import { useEffect, useState } from 'react';
import { LookbookPhoto } from '@/lib/types';
import Link from 'next/link';

export default function LookbookPage() {
  const [photos, setPhotos] = useState<LookbookPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    imageUrl: '',
    caption: '',
  });

  useEffect(() => {
    fetch('/api/site-data')
      .then((res) => res.json())
      .then((data) => {
        setPhotos(data.lookbookPhotos.sort((a: LookbookPhoto, b: LookbookPhoto) => a.order - b.order));
        setLoading(false);
      });
  }, []);

  async function handleAddPhoto(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/lookbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const newPhoto = await res.json();
      setPhotos([...photos, newPhoto].sort((a, b) => a.order - b.order));
      setFormData({ imageUrl: '', caption: '' });
      setShowForm(false);
    } catch (error) {
      console.error('Error adding photo:', error);
    }
  }

  async function handleDeletePhoto(id: string) {
    if (!confirm('Are you sure?')) return;
    try {
      await fetch(`/api/admin/lookbook?id=${id}`, { method: 'DELETE' });
      setPhotos(photos.filter((p) => p.id !== id));
    } catch (error) {
      console.error('Error deleting photo:', error);
    }
  }

  if (loading) return null;

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-light-grey bg-white">
        <div className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <Link href="/admin/dashboard" className="text-grey hover:text-black text-sm mb-2 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-black">Lookbook Photos</h1>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-black text-cream px-6 py-2 text-sm font-medium hover:bg-grey transition"
          >
            {showForm ? 'Cancel' : '+ Add Photo'}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {showForm && (
          <form onSubmit={handleAddPhoto} className="bg-white border border-light-grey p-8 mb-8 space-y-4">
            <input
              type="text"
              placeholder="Image URL"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              required
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
            <input
              type="text"
              placeholder="Caption (optional)"
              value={formData.caption}
              onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
            <button
              type="submit"
              className="w-full bg-black text-cream py-2 font-medium hover:bg-grey transition"
            >
              Add Photo
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {photos.map((photo) => (
            <div key={photo.id} className="bg-white border border-light-grey">
              <img src={photo.imageUrl} alt={photo.caption} className="w-full h-64 object-cover" />
              <div className="p-4">
                {photo.caption && <p className="text-sm text-grey mb-3">{photo.caption}</p>}
                <button
                  onClick={() => handleDeletePhoto(photo.id)}
                  className="w-full text-sm px-3 py-2 border border-light-grey text-red-600 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
