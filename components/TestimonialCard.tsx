import type { Testimonial } from '@/types'

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export default function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  const clientName = testimonial.metadata?.client_name || 'Anonymous'
  const quote = testimonial.metadata?.quote
  const project = testimonial.metadata?.project
  const rating = testimonial.metadata?.rating || 0

  if (!quote) {
    return null
  }

  return (
    <div
      className="bg-gallery-900/50 border border-gallery-800/50 rounded-xl p-6 sm:p-8 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Stars */}
      {rating > 0 && (
        <div className="flex gap-1 mb-4">
          {Array.from({ length: 5 }, (_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${i < rating ? 'text-accent' : 'text-gallery-700'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      )}

      {/* Quote */}
      <blockquote className="text-gallery-200 font-light leading-relaxed mb-6">
        &ldquo;{quote}&rdquo;
      </blockquote>

      {/* Client Info */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
          <span className="text-sm font-medium text-accent">
            {clientName.charAt(0).toUpperCase()}
          </span>
        </div>
        <div>
          <p className="text-sm font-medium text-white">{clientName}</p>
          {project && (
            <p className="text-xs text-gallery-500">{project}</p>
          )}
        </div>
      </div>
    </div>
  )
}