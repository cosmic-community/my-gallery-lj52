import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import CollectionCard from '@/components/CollectionCard'
import TestimonialCard from '@/components/TestimonialCard'
import PhotoGrid from '@/components/PhotoGrid'
import { getCollections, getPhotos, getTestimonials } from '@/lib/cosmic'

export default async function HomePage() {
  const [collections, photos, testimonials] = await Promise.all([
    getCollections(),
    getPhotos(),
    getTestimonials(),
  ])

  const featuredPhoto = photos.length > 0 ? photos[0] : null

  return (
    <>
      {/* Hero */}
      <HeroSection featuredPhoto={featuredPhoto} />

      {/* Featured Photos */}
      {photos.length > 0 && (
        <section className="section-padding">
          <div className="section-container">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">Featured Work</p>
                <h2 className="heading-lg text-white">Latest Photos</h2>
              </div>
              <Link
                href="/gallery"
                className="text-sm tracking-wider uppercase text-gallery-400 hover:text-white transition-colors duration-300 flex items-center gap-2"
              >
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <PhotoGrid photos={photos} maxPhotos={6} />
          </div>
        </section>
      )}

      {/* Collections */}
      {collections.length > 0 && (
        <section className="section-padding bg-gallery-900/30">
          <div className="section-container">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">Explore</p>
                <h2 className="heading-lg text-white">Collections</h2>
              </div>
              <Link
                href="/collections"
                className="text-sm tracking-wider uppercase text-gallery-400 hover:text-white transition-colors duration-300 flex items-center gap-2"
              >
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {collections.slice(0, 3).map((collection, index) => (
                <CollectionCard key={collection.id} collection={collection} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section-padding">
          <div className="section-container">
            <div className="text-center mb-12">
              <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">Client Love</p>
              <h2 className="heading-lg text-white">What Clients Say</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {testimonials.slice(0, 3).map((testimonial, index) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
              ))}
            </div>
            {testimonials.length > 3 && (
              <div className="text-center mt-10">
                <Link
                  href="/testimonials"
                  className="inline-flex items-center gap-2 text-sm tracking-wider uppercase text-gallery-400 hover:text-white transition-colors duration-300"
                >
                  Read All Testimonials
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-gradient-to-b from-gallery-900/50 to-gallery-950">
        <div className="section-container text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">Interested?</p>
          <h2 className="heading-lg text-white mb-6">Let&apos;s Work Together</h2>
          <p className="body-lg max-w-xl mx-auto mb-8">
            Ready to capture your special moments? Get in touch to discuss your project.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-gallery-950 text-sm tracking-wider uppercase font-medium hover:bg-accent-light transition-all duration-300 rounded-sm"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  )
}