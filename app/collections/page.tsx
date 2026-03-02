import type { Metadata } from 'next'
import CollectionCard from '@/components/CollectionCard'
import { getCollections } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Collections — My Gallery',
  description: 'Browse curated photography collections.',
}

export default async function CollectionsPage() {
  const collections = await getCollections()

  return (
    <div className="pt-20 sm:pt-24">
      {/* Header */}
      <section className="section-padding pb-8 sm:pb-12">
        <div className="section-container">
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">Curated Sets</p>
          <h1 className="heading-xl text-white mb-4">Collections</h1>
          <p className="body-lg max-w-2xl">
            Explore themed collections of photographs, each telling a unique visual story.
          </p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="section-container pb-16 sm:pb-24">
        {collections.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((collection, index) => (
              <CollectionCard key={collection.id} collection={collection} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <svg className="w-20 h-20 mx-auto text-gallery-700 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <h2 className="heading-md text-gallery-400 mb-3">No Collections Yet</h2>
            <p className="body-md">Collections will appear here once added to the CMS.</p>
          </div>
        )}
      </section>
    </div>
  )
}