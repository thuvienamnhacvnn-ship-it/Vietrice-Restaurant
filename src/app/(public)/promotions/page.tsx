import type { Metadata } from 'next'

import { getLocale } from '@/i18n'
import { nextExpiring } from '@/lib/promotions'
import { getPublicPromotions } from '@/server/catalogue'
import { PromotionsSection } from '@/components/promotions/PromotionsSection'

export const metadata: Metadata = {
  title: 'Special Promotions',
  description: 'Aktuelle Angebote und Aktionen im Viet Rice Berlin.',
}

export default async function PromotionsPage() {
  const locale = await getLocale()
  const now = new Date()
  const promotions = await getPublicPromotions(locale, now)
  const soonest = nextExpiring(promotions)

  return (
    // Clear the fixed header below xl, where it is the taller mobile bar.
    <div className="bg-background pt-[61px] xl:pt-0">
      <PromotionsSection
        promotions={promotions}
        soonestEndingIso={soonest?.endsAtIso ?? null}
        serverNowIso={now.toISOString()}
        showAllLink={false}
      />
    </div>
  )
}
