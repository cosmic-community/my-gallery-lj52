// app/collections/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import PhotoCard from '@/components/PhotoCard'
import { getCollectionBySlug, getPhotosByCollection, getCollections } from '@/lib/cosmic'
import { notFound } from 'next/navigation'

interface CollectionPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params
  const collection = await getCollectionBySlug(slug)

  if (!collection) {
    return { title: 'Collection Not Found — My Gallery' }
  }

  const name = collection.metadata?.name || collection.title

  return {
    title: `${name} — My Gallery`,
    description: collection.metadata?.description || `View the ${name} photography collection.`,
  }
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params
  const collection = await getCollectionBySlug(slug)

  if (!collection) {
    notFound()
  }

  const photos = await getPhotosByCollection(collection.id)
  const name = collection.metadata?.name || collection.title
  const description = collection.metadata?.description
  const coverImage = collection.metadata?.cover_image?.imgix_url

  return (
    <div className="pt-20 sm:pt-24">
      {/* Hero Banner */}
      {coverImage && (
        <section className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
          <img
            src={`${coverImage}?w=1920&h=600&fit=crop&auto=format,compress&q=80`}
            alt={name}
            className="w-full h-full object-cover"
            width={1920}
            height={600}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gallery-950 via-gallery-950/50 to-gallery-950/20" />
        </section>
      )}

      {/* Header */}
      <section className={`section-padding pb-8 sm:pb-12 ${coverImage ? '-mt-20 relative z-10' : ''}`}>
        <div className="section-container">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-sm tracking-wider uppercase text-gallery-500 hover:text-white transition-colors duration-300 mb-6"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            All Collections
          </Link>
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">Collection</p>
          <h1 className="heading-xl text-white mb-4">{name}</h1>
          {description && (
            <p className="body-lg max-w-2xl">{description}</p>
          )}
          {photos.length > 0 && (
            <p className="text-sm text-gallery-500 mt-4">{photos.length} photo{photos.length !== 1 ? 's' : ''}</p>
          )}
        </div>
      </section>

      {/* Photos Grid */}
      <section className="section-container pb-16 sm:pb-24">
        {photos.length > 0 ? (
          <div className="masonry-grid">
            {photos.map((photo, index) => (
              <PhotoCard key={photo.id} photo={photo} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <svg className="w-20 h-20 mx-auto text-gallery-700 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h2 className="heading-md text-gallery-400 mb-3">No Photos in This Collection</h2>
            <p className="body-md">Photos will appear here once added to this collection.</p>
          </div>
        )}
      </section>
    </div>
  )
}