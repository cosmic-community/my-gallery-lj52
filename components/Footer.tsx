import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-gallery-800/50 bg-gallery-950">
      <div className="section-container py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-xl font-light tracking-widest text-white uppercase"
            >
              My Gallery
            </Link>
            <p className="mt-4 body-md max-w-xs">
              Capturing moments, creating memories. A visual journey through the lens.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase text-gallery-300 mb-4">
              Navigate
            </h3>
            <div className="flex flex-col gap-3">
              <Link
                href="/gallery"
                className="text-sm text-gallery-500 hover:text-white transition-colors duration-300"
              >
                Gallery
              </Link>
              <Link
                href="/collections"
                className="text-sm text-gallery-500 hover:text-white transition-colors duration-300"
              >
                Collections
              </Link>
              <Link
                href="/about"
                className="text-sm text-gallery-500 hover:text-white transition-colors duration-300"
              >
                About
              </Link>
              <Link
                href="/testimonials"
                className="text-sm text-gallery-500 hover:text-white transition-colors duration-300"
              >
                Testimonials
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase text-gallery-300 mb-4">
              Get in Touch
            </h3>
            <p className="text-sm text-gallery-500">
              Interested in working together? Visit the about page for contact details.
            </p>
            <Link
              href="/about"
              className="inline-block mt-4 text-sm text-accent hover:text-accent-light transition-colors duration-300"
            >
              Contact Me →
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gallery-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gallery-600">
            © {currentYear} My Gallery. All rights reserved.
          </p>
          <p className="text-xs text-gallery-600">
            Powered by{' '}
            <a
              href="https://www.cosmicjs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gallery-400 hover:text-white transition-colors duration-300"
            >
              Cosmic
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}