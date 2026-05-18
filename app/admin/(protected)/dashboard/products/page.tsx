'use client';

import { useEffect, useState } from 'react';
import { Product } from '@/lib/types';
import Link from 'next/link';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    image: '',
  });

  useEffect(() => {
    fetch('/api/site-data')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  async function handleAddProduct(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
        }),
      });
      const newProduct = await res.json();
      setProducts([...products, newProduct]);
      setFormData({ name: '', price: '', description: '', category: '', image: '' });
      setShowForm(false);
    } catch (error) {
      console.error('Error adding product:', error);
    }
  }

  async function handleDeleteProduct(id: string) {
    if (!confirm('Are you sure?')) return;
    try {
      await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' });
      setProducts(products.filter((p) => p.id !== id));
    } catch (error) {
      console.error('Error deleting product:', error);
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
            <h1 className="text-2xl font-bold text-black">Products</h1>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-black text-cream px-6 py-2 text-sm font-medium hover:bg-grey transition"
          >
            {showForm ? 'Cancel' : '+ Add Product'}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {showForm && (
          <form onSubmit={handleAddProduct} className="bg-white border border-light-grey p-8 mb-8 space-y-4">
            <input
              type="text"
              placeholder="Product Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
            <input
              type="text"
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
            <input
              type="text"
              placeholder="Image URL"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full px-4 py-2 border border-light-grey focus:outline-none focus:border-black"
            />
            <button
              type="submit"
              className="w-full bg-black text-cream py-2 font-medium hover:bg-grey transition"
            >
              Add Product
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white border border-light-grey p-4">
              {product.image && (
                <img src={product.image} alt={product.name} className="w-full h-40 object-cover mb-4" />
              )}
              <h3 className="font-bold text-black mb-1">{product.name}</h3>
              <p className="text-grey text-sm mb-1">{product.category}</p>
              <p className="text-lg font-bold text-black mb-3">${product.price}</p>
              <button
                onClick={() => handleDeleteProduct(product.id)}
                className="w-full text-sm px-3 py-2 border border-light-grey text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
