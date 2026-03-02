import Link from 'next/link'
import type { Collection } from '@/types'

interface CollectionCardProps {
  collection: Collection;
  index?: number;
}

export default function CollectionCard({ collection, index = 0 }: CollectionCardProps) {
  const coverImage = collection.metadata?.cover_image?.imgix_url
  const name = collection.metadata?.name || collection.title
  const description = collection.metadata?.description

  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group relative block overflow-hidden rounded-lg aspect-[4/3] animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Image */}
      {coverImage ? (
        <img
          src={`${coverImage}?w=800&h=600&fit=crop&auto=format,compress`}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          width={400}
          height={300}
        />
      ) : (
        <div className="w-full h-full bg-gallery-800 flex items-center justify-center">
          <svg className="w-12 h-12 text-gallery-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-gallery-950/90 via-gallery-950/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-xl sm:text-2xl font-light text-white mb-2 group-hover:text-accent transition-colors duration-300">
          {name}
        </h3>
        {description && (
          <p className="text-sm text-gallery-300 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
            {description}
          </p>
        )}
        <span className="inline-flex items-center gap-1 text-xs tracking-wider uppercase text-accent mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          View Collection
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  )
}