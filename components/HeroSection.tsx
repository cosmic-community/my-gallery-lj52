import Link from 'next/link'
import type { Photo } from '@/types'

interface HeroSectionProps {
  featuredPhoto?: Photo | null;
}

export default function HeroSection({ featuredPhoto }: HeroSectionProps) {
  const heroImage = featuredPhoto?.metadata?.image?.imgix_url

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      {heroImage ? (
        <div className="absolute inset-0">
          <img
            src={`${heroImage}?w=1920&h=1080&fit=crop&auto=format,compress&q=80`}
            alt={featuredPhoto?.title || 'Featured photography'}
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gallery-950/70 via-gallery-950/40 to-gallery-950" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-gallery-900 via-gallery-950 to-gallery-950" />
      )}

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <p className="text-sm sm:text-base tracking-[0.3em] uppercase text-accent mb-6 animate-fade-in">
          Photography Portfolio
        </p>
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-extralight tracking-tight text-white mb-6 animate-fade-in-up">
          My Gallery
        </h1>
        <p className="body-lg max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          A curated collection of moments captured through the lens. 
          Explore stories told through light, composition, and emotion.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-gallery-950 text-sm tracking-wider uppercase font-medium hover:bg-accent hover:text-white transition-all duration-300 rounded-sm"
          >
            View Gallery
          </Link>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-gallery-400 text-gallery-200 text-sm tracking-wider uppercase font-medium hover:bg-white/10 transition-all duration-300 rounded-sm"
          >
            Browse Collections
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '0.8s' }}>
        <span className="text-xs tracking-widest uppercase text-gallery-500">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gallery-500 to-transparent" />
      </div>
    </section>
  )
}