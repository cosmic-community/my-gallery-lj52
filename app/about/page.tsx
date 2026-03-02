import type { Metadata } from 'next'
import Link from 'next/link'
import TestimonialCard from '@/components/TestimonialCard'
import { getAbout, getTestimonials } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'About — My Gallery',
  description: 'Learn more about the photographer behind the lens.',
}

export default async function AboutPage() {
  const [about, testimonials] = await Promise.all([
    getAbout(),
    getTestimonials(),
  ])

  const name = about?.metadata?.name || 'The Photographer'
  const bio = about?.metadata?.bio
  const portrait = about?.metadata?.portrait?.imgix_url
  const contactEmail = about?.metadata?.contact_email

  return (
    <div className="pt-20 sm:pt-24">
      {/* About Section */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Portrait */}
            <div className="order-2 lg:order-1">
              {portrait ? (
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={`${portrait}?w=800&h=1000&fit=crop&auto=format,compress`}
                    alt={name}
                    className="w-full h-auto object-cover"
                    width={400}
                    height={500}
                  />
                  <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10" />
                </div>
              ) : (
                <div className="aspect-[4/5] bg-gallery-900 rounded-xl flex items-center justify-center">
                  <svg className="w-24 h-24 text-gallery-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="order-1 lg:order-2">
              <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">About</p>
              <h1 className="heading-xl text-white mb-6">{name}</h1>
              {bio ? (
                <div className="space-y-4">
                  {bio.split('\n').filter(Boolean).map((paragraph, index) => (
                    <p key={index} className="body-lg">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="body-lg">
                  A passionate photographer dedicated to capturing beautiful moments through the lens.
                </p>
              )}

              {/* Contact */}
              {contactEmail && (
                <div className="mt-10 pt-8 border-t border-gallery-800/50">
                  <h3 className="text-sm tracking-wider uppercase text-gallery-300 mb-3">Get in Touch</h3>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="inline-flex items-center gap-3 text-accent hover:text-accent-light transition-colors duration-300 group"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-lg font-light">{contactEmail}</span>
                  </a>
                </div>
              )}

              {/* Quick Links */}
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gallery-950 text-sm tracking-wider uppercase font-medium hover:bg-accent hover:text-white transition-all duration-300 rounded-sm"
                >
                  View Gallery
                </Link>
                <Link
                  href="/collections"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-gallery-600 text-gallery-200 text-sm tracking-wider uppercase font-medium hover:bg-white/10 transition-all duration-300 rounded-sm"
                >
                  Browse Collections
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section-padding bg-gallery-900/30">
          <div className="section-container">
            <div className="text-center mb-12">
              <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">Client Love</p>
              <h2 className="heading-lg text-white">What People Say</h2>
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
    </div>
  )
}