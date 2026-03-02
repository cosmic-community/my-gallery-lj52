'use client'

import { useState } from 'react'
import type { Photo } from '@/types'

interface PhotoCardProps {
  photo: Photo;
  index?: number;
}

export default function PhotoCard({ photo, index = 0 }: PhotoCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const image = photo.metadata?.image?.imgix_url
  const description = photo.metadata?.description
  const cameraDetails = photo.metadata?.camera_details
  const collectionTitle = photo.metadata?.collection?.metadata?.name || photo.metadata?.collection?.title

  if (!image) {
    return null
  }

  return (
    <>
      {/* Card */}
      <div
        className="masonry-item group cursor-pointer animate-fade-in"
        style={{ animationDelay: `${index * 0.05}s` }}
        onClick={() => setIsExpanded(true)}
      >
        <div className="relative overflow-hidden rounded-lg">
          <img
            src={`${image}?w=800&auto=format,compress&q=85`}
            alt={photo.title || 'Photo'}
            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
            width={400}
            height={300}
          />
          <div className="absolute inset-0 bg-gallery-950/0 group-hover:bg-gallery-950/40 transition-all duration-500 flex items-end">
            <div className="p-4 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
              <h3 className="text-sm font-medium text-white truncate">
                {photo.title}
              </h3>
              {collectionTitle && (
                <p className="text-xs text-gallery-300 mt-1">{collectionTitle}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-50 bg-gallery-950/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={() => setIsExpanded(false)}
        >
          <button
            onClick={() => setIsExpanded(false)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 flex items-center justify-center text-gallery-400 hover:text-white transition-colors duration-300 z-10"
            aria-label="Close lightbox"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div
            className="max-w-5xl w-full flex flex-col lg:flex-row gap-6 items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-1 max-h-[70vh] lg:max-h-[80vh]">
              <img
                src={`${image}?w=1600&auto=format,compress&q=90`}
                alt={photo.title || 'Photo'}
                className="w-full h-full object-contain rounded-lg"
                width={800}
                height={600}
              />
            </div>

            <div className="lg:w-72 w-full text-center lg:text-left">
              <h2 className="text-xl font-light text-white mb-3">{photo.title}</h2>
              {description && (
                <p className="body-md mb-4">{description}</p>
              )}
              {cameraDetails && (
                <div className="mb-4">
                  <span className="text-xs tracking-wider uppercase text-gallery-500 block mb-1">
                    Camera Details
                  </span>
                  <p className="text-sm text-gallery-300">{cameraDetails}</p>
                </div>
              )}
              {collectionTitle && (
                <div>
                  <span className="text-xs tracking-wider uppercase text-gallery-500 block mb-1">
                    Collection
                  </span>
                  <p className="text-sm text-accent">{collectionTitle}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}