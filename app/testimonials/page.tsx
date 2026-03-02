import type { Metadata } from 'next'
import TestimonialCard from '@/components/TestimonialCard'
import { getTestimonials } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Testimonials — My Gallery',
  description: 'Read what clients say about their photography experience.',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="pt-20 sm:pt-24">
      {/* Header */}
      <section className="section-padding pb-8 sm:pb-12">
        <div className="section-container">
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">Client Love</p>
          <h1 className="heading-xl text-white mb-4">Testimonials</h1>
          <p className="body-lg max-w-2xl">
            Kind words from clients who trusted me with their special moments.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-container pb-16 sm:pb-24">
        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <svg className="w-20 h-20 mx-auto text-gallery-700 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <h2 className="heading-md text-gallery-400 mb-3">No Testimonials Yet</h2>
            <p className="body-md">Client testimonials will appear here once added to the CMS.</p>
          </div>
        )}
      </section>
    </div>
  )
}