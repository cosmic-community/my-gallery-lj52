# My Gallery

![My Gallery Preview](https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop&auto=format,compress)

A stunning photography portfolio built with Next.js 16 and Cosmic CMS. Showcases photo collections, individual galleries, photographer bio, and client testimonials in an elegant, immersive design.

## Features

- 📸 **Dynamic Photo Galleries** — Browse photos organized by collection
- 🗂️ **Collection Showcase** — Curated photography collections with cover images
- 👤 **About Section** — Photographer bio with portrait and contact info
- 💬 **Client Testimonials** — Star-rated testimonials from clients
- 🎨 **Masonry Grid Layout** — Beautiful responsive photo layouts
- 🔍 **SEO Optimized** — Server-side rendering with proper meta tags
- 📱 **Fully Responsive** — Looks great on all devices
- ⚡ **Fast Performance** — Optimized images via imgix

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmic-staging.com/projects/new?clone_bucket=69a5117333dd5691286459bb&clone_repository=69a5128d1223a8f601dc7e8f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a photography portfolio with photo galleries, collections, an about section, and client testimonials."

### Code Generation Prompt

> "Build a Next.js application for a creative portfolio called 'My Gallery'. The content is managed in Cosmic CMS with the following object types: collections, photos, about, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS for content management
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript
- [React 19](https://react.dev/) — UI library

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with your bucket configured

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd my-gallery
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:

Create a `.env.local` file with your Cosmic credentials:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

### Fetching Collections
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: collections } = await cosmic.objects
  .find({ type: 'collections' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Photos by Collection
```typescript
const { objects: photos } = await cosmic.objects
  .find({ type: 'photos', 'metadata.collection': collectionId })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application integrates with the following Cosmic object types:

| Object Type | Description |
|---|---|
| **Collections** | Photography collections with name, description, and cover image |
| **Photos** | Individual photos with description, image, camera details, and collection reference |
| **About** | Photographer information with name, bio, portrait, and contact email |
| **Testimonials** | Client testimonials with name, quote, project, and rating |

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy!

### Netlify
1. Push your code to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Add environment variables in site settings
5. Deploy!

<!-- README_END -->