'use client'

import { Facebook, Instagram, MapPin, Music2, Phone } from 'lucide-react'

import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { site } from '@/config/site'
import { useT } from '@/i18n/provider'
import { cn } from '@/lib/utils'

/**
 * Sticky vertical social rail pinned to the right edge of the viewport.
 * On small screens it shrinks and tucks in so it never covers content.
 *
 * Lucide ships no TikTok glyph; `Music2` is the closest neutral stand-in and is
 * labelled correctly for screen readers.
 */
const links = [
  { key: 'instagram', href: site.social.instagram, Icon: Instagram },
  { key: 'facebook', href: site.social.facebook, Icon: Facebook },
  { key: 'tiktok', href: site.social.tiktok, Icon: Music2 },
  { key: 'maps', href: site.social.googleMaps, Icon: MapPin },
] as const

export function SocialRail({ className }: { className?: string }) {
  const t = useT()

  return (
    <nav
      aria-label={t.social.followUs}
      className={cn(
        'fixed right-2 top-1/2 z-40 -translate-y-1/2 sm:right-3 lg:right-5',
        'hidden flex-col gap-3 lg:flex',
        className,
      )}
    >
      {/* Hotline sits above the social icons — the fastest way to reach the
          restaurant stays the first thing in the rail. */}
      <a
        href={site.phone.href}
        aria-label={`Hotline ${site.phone.display}`}
        title={site.phone.display}
        className="group grid h-9 w-9 place-items-center rounded-full border border-gold/60 bg-gold-gradient text-[#1a1408] shadow-gold transition-all duration-300 hover:shadow-gold-lg sm:h-10 sm:w-10"
      >
        <Phone
          className="h-[15px] w-[15px] transition-transform duration-300 group-hover:scale-110 sm:h-4 sm:w-4"
          aria-hidden
        />
      </a>

      <a
        href={site.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp ${site.whatsapp.display}`}
        title={`WhatsApp ${site.whatsapp.display}`}
        className="grid h-9 w-9 place-items-center rounded-full bg-[#25d366] text-[#06210f] transition-transform duration-300 hover:scale-110 sm:h-10 sm:w-10"
      >
        <WhatsAppIcon className="h-5 w-5" />
      </a>

      <span aria-hidden className="mx-auto h-3 w-px bg-gold/30" />

      {links.map(({ key, href, Icon }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.social[key]}
          title={t.social[key]}
          className="group grid h-9 w-9 place-items-center rounded-full border border-gold/40 bg-black/65 text-gold transition-all duration-300 hover:border-gold hover:bg-gold/15 hover:text-gold-light hover:shadow-gold sm:h-10 sm:w-10"
        >
          <Icon
            className="h-[15px] w-[15px] transition-transform duration-300 group-hover:scale-110 sm:h-4 sm:w-4"
            aria-hidden
          />
        </a>
      ))}
    </nav>
  )
}
