import type { Metadata } from 'next'

import { getPublicGallery } from '@/server/catalogue'
import { GallerySection } from '@/components/gallery/GallerySection'

export const metadata: Metadata = {
  title: 'Galerie',
  description: 'Ein Blick in das Viet Rice — Restaurant, Sushi Bar, Private Room und Terrasse.',
}

export default async function GalleryPage() {
  const items = await getPublicGallery()

  return (
    // Clear the fixed header below xl, where it is the taller mobile bar.
    <div className="bg-background pt-[61px] xl:pt-0">
      <GallerySection items={items} />
    </div>
  )
}
