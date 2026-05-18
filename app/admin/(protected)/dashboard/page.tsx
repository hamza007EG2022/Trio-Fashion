import Link from 'next/link';

export default async function AdminDashboard() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="border-b border-light-grey bg-white">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-black">Admin Dashboard</h1>
          <form action="/api/admin/logout" method="POST" className="inline">
            <button
              type="submit"
              className="text-sm text-grey hover:text-black transition"
            >
              Logout
            </button>
          </form>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Brand Settings */}
          <Link
            href="/admin/dashboard/brand"
            className="p-8 border border-light-grey hover:border-black transition bg-white"
          >
            <h2 className="text-xl font-bold text-black mb-2">Brand Settings</h2>
            <p className="text-grey text-sm">Customize brand name, logo, colors</p>
          </Link>

          {/* Hero Section */}
          <Link
            href="/admin/dashboard/hero"
            className="p-8 border border-light-grey hover:border-black transition bg-white"
          >
            <h2 className="text-xl font-bold text-black mb-2">Hero Section</h2>
            <p className="text-grey text-sm">Edit homepage hero content</p>
          </Link>

          {/* Products */}
          <Link
            href="/admin/dashboard/products"
            className="p-8 border border-light-grey hover:border-black transition bg-white"
          >
            <h2 className="text-xl font-bold text-black mb-2">Products</h2>
            <p className="text-grey text-sm">Manage your product catalog</p>
          </Link>

          {/* Lookbook */}
          <Link
            href="/admin/dashboard/lookbook"
            className="p-8 border border-light-grey hover:border-black transition bg-white"
          >
            <h2 className="text-xl font-bold text-black mb-2">Lookbook</h2>
            <p className="text-grey text-sm">Upload and reorder lookbook photos</p>
          </Link>

          {/* About Page */}
          <Link
            href="/admin/dashboard/about"
            className="p-8 border border-light-grey hover:border-black transition bg-white"
          >
            <h2 className="text-xl font-bold text-black mb-2">About Page</h2>
            <p className="text-grey text-sm">Edit brand story and images</p>
          </Link>

          {/* Contact Info */}
          <Link
            href="/admin/dashboard/contact"
            className="p-8 border border-light-grey hover:border-black transition bg-white"
          >
            <h2 className="text-xl font-bold text-black mb-2">Contact Info</h2>
            <p className="text-grey text-sm">Social media and contact details</p>
          </Link>
        </div>
      </main>
    </div>
  );
}
