import type { Metadata } from 'next'
import PhotoCard from '@/components/PhotoCard'
import { getPhotos } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Gallery — My Gallery',
  description: 'Browse the full collection of photography work.',
}

export default async function GalleryPage() {
  const photos = await getPhotos()

  return (
    <div className="pt-20 sm:pt-24">
      {/* Header */}
      <section className="section-padding pb-8 sm:pb-12">
        <div className="section-container">
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">All Work</p>
          <h1 className="heading-xl text-white mb-4">Gallery</h1>
          <p className="body-lg max-w-2xl">
            Browse through the complete collection of photographs. Click any image to view it in full.
          </p>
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
            <h2 className="heading-md text-gallery-400 mb-3">No Photos Yet</h2>
            <p className="body-md">Photos will appear here once added to the CMS.</p>
          </div>
        )}
      </section>
    </div>
  )
}