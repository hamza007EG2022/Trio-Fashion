# TRIO-Fashion - Premium Streetwear Showcase

A minimal luxury streetwear brand website built with Next.js, featuring an admin dashboard for real-time content management.

## Features

✨ **Public Site**
- Full-screen hero section with CTAs
- Editorial lookbook gallery grid
- Product showcase with pricing
- About/brand story page
- Contact & social media links
- Minimal luxury aesthetic (cream, black, grey)
- Smooth transitions & hover animations
- Mobile-first responsive design

🛠️ **Admin Panel (Password Protected)**
- Brand customization (name, logo, colors, tagline)
- Hero section editor with image upload
- Product management (create, edit, delete)
- Lookbook photo upload & management
- About page editor
- Contact info & social media links
- Real-time updates reflected on public site

## Tech Stack

- **Framework**: Next.js 16.2.6 with TypeScript
- **Styling**: Tailwind CSS
- **Storage**: JSON file-based (local)
- **Auth**: Simple password-based with HTTP-only cookies
- **Deployment**: Ready for Vercel

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
git clone <your-repo-url>
cd trio-fashion
npm install
```

### Environment Setup

Create a `.env.local` file:

```env
ADMIN_PASSWORD=trio2024
```

Change this to a secure password in production!

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

- **Public site**: `http://localhost:3000`
- **Admin login**: `http://localhost:3000/admin/login`
- **Default password**: `trio2024`

## Project Structure

```
trio-fashion/
├── app/
│   ├── admin/
│   │   ├── login/           # Login page
│   │   └── (protected)/     # Auth-protected admin routes
│   │       └── dashboard/   # Admin dashboard & editor pages
│   ├── api/
│   │   ├── admin/           # Admin API endpoints
│   │   └── site-data        # Data retrieval
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   ├── lookbook/            # Lookbook page
│   ├── about/               # About page
│   └── contact/             # Contact page
├── lib/
│   ├── types.ts             # TypeScript interfaces
│   ├── auth.ts              # Authentication utilities
│   └── storage.ts           # File-based data management
├── data/
│   └── site-data.json       # Site content (auto-generated)
└── public/                  # Static assets
```

## Admin Pages

After logging in, access these editors:

- **Brand Settings** - `/admin/dashboard/brand`
- **Hero Section** - `/admin/dashboard/hero`
- **Products** - `/admin/dashboard/products`
- **Lookbook** - `/admin/dashboard/lookbook`
- **About Page** - `/admin/dashboard/about`
- **Contact Info** - `/admin/dashboard/contact`

## Data Management

All site content is stored in `data/site-data.json`. Changes made through the admin panel are saved immediately and reflected live on the public site.

To reset to defaults, delete `data/site-data.json` and restart the server.

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow the prompts to deploy.

### Environment Variables (Production)

Set in your hosting provider:
- `ADMIN_PASSWORD` - Your secure admin password

## Customization

### Colors

Update Tailwind theme in `tailwind.config.ts`:
- `cream` - Background color
- `grey` - Accent/text color
- `light-grey` - Borders/dividers

### Fonts

Default: System fonts. To use custom fonts, import in `app/layout.tsx`.

### Images

Use the admin panel to upload:
- Logo image
- Hero background
- Product images
- Lookbook photos

## Security Notes

⚠️ **Important for Production:**
1. Change `ADMIN_PASSWORD` to a strong password
2. Deploy only over HTTPS
3. Use environment variables (not .env.local)
4. Consider adding rate limiting for login attempts
5. Add CSRF protection if needed

## Performance

- Fast refresh with Turbopack
- Optimized image loading
- Minimal CSS with Tailwind
- JSON storage is lightweight for small-medium sites

## Future Enhancements

- Database integration (PostgreSQL, MongoDB)
- Image optimization & CDN
- Multi-language support
- Email notifications
- Advanced analytics
- Inventory management
- E-commerce integration

## License

MIT

## Support

For questions or issues, check the code comments or review the component structure.

---

Built with ❤️ for minimal luxury streetwear brands.
