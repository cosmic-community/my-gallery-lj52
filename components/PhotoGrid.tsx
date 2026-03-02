import PhotoCard from '@/components/PhotoCard'
import type { Photo } from '@/types'

interface PhotoGridProps {
  photos: Photo[];
  maxPhotos?: number;
}

export default function PhotoGrid({ photos, maxPhotos }: PhotoGridProps) {
  if (!photos || photos.length === 0) {
    return (
      <div className="text-center py-16">
        <svg className="w-16 h-16 mx-auto text-gallery-700 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="body-md">No photos to display yet.</p>
      </div>
    )
  }

  const displayPhotos = maxPhotos ? photos.slice(0, maxPhotos) : photos

  return (
    <div className="masonry-grid">
      {displayPhotos.map((photo, index) => (
        <PhotoCard key={photo.id} photo={photo} index={index} />
      ))}
    </div>
  )
}