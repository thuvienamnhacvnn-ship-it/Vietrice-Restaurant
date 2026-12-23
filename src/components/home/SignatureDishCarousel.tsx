'use client'

import { useCallback, useEffect, useRef } from 'react'
import Image from 'next/image'

import type { SignatureDish } from '@/content/signature-dishes'
import type { Locale } from '@/i18n/config'
import { useI18n } from '@/i18n/provider'
import { cn } from '@/lib/utils'
import { localizedName } from '@/lib/dish'

type Props = {
  dishes: SignatureDish[]
  activeSlug: string
  onSelect: (slug: string) => void
}

/**
 * Horizontal strip of signature dishes under the hero.
 *
 * Selecting a card swaps the hero media in place — no navigation, no reload.
 * The strip is a radio group so arrow keys move between dishes natively, and it
 * scrolls/swipes on touch devices.
 */
export function SignatureDishCarousel({ dishes, activeSlug, onSelect }: Props) {
  const { t, locale } = useI18n()
  const listRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  // Keep the active card in view when it changes from outside (e.g. autoplay).
  useEffect(() => {
    const el = itemRefs.current[activeSlug]
    if (!el || !listRef.current) return
    const list = listRef.current
    const outLeft = el.offsetLeft < list.scrollLeft
    const outRight = el.offsetLeft + el.offsetWidth > list.scrollLeft + list.clientWidth
    if (outLeft || outRight) {
      list.scrollTo({ left: el.offsetLeft - 24, behavior: 'smooth' })
    }
  }, [activeSlug])

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const i = dishes.findIndex((d) => d.slug === activeSlug)
      if (i < 0) return
      let next = i
      if (e.key === 'ArrowRight') next = (i + 1) % dishes.length
      else if (e.key === 'ArrowLeft') next = (i - 1 + dishes.length) % dishes.length
      else if (e.key === 'Home') next = 0
      else if (e.key === 'End') next = dishes.length - 1
      else return
      e.preventDefault()
      const slug = dishes[next].slug
      onSelect(slug)
      itemRefs.current[slug]?.focus()
    },
    [dishes, activeSlug, onSelect],
  )

  return (
    <div className="relative">
      {/* The strip is labelled for assistive tech but carries no visible
          heading — the reference banner has none. */}
      <h2 className="sr-only">{t.hero.signatureDishes}</h2>

      <div
        ref={listRef}
        role="radiogroup"
        aria-label={t.hero.dishCarouselLabel}
        onKeyDown={onKeyDown}
        // All dishes are always visible: two rows of four on phones, one row from lg.
        className="grid grid-cols-4 gap-1.5 lg:grid-cols-8 lg:gap-2.5"
      >
        {dishes.map((dish) => {
          const active = dish.slug === activeSlug
          return (
            <button
              key={dish.slug}
              ref={(el) => {
                itemRefs.current[dish.slug] = el
              }}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              onClick={() => onSelect(dish.slug)}
              className={cn(
                'fx-press group relative w-full min-w-0 overflow-hidden rounded-lg border text-left transition-all duration-400',
                active
                  ? 'border-gold shadow-gold'
                  : 'border-gold/15 hover:border-gold/45 hover:shadow-gold',
              )}
            >
              <span className="relative block aspect-[4/3] lg:aspect-square xl:aspect-[16/10] overflow-hidden">
                <Image
                  src={dish.thumbnail}
                  alt={localizedName(dish, locale as Locale)}
                  fill
                  sizes="(min-width: 1536px) 240px, 180px"
                  className={cn(
                    'object-cover transition-transform duration-700',
                    active ? 'scale-105' : 'group-hover:scale-105',
                  )}
                />
                <span
                  aria-hidden
                  className={cn(
                    'absolute inset-0 transition-opacity duration-500',
                    active ? 'bg-black/5' : 'bg-black/35 group-hover:bg-black/15',
                  )}
                />
              </span>

              {/* Name sits on the photo, so the card is only as tall as the picture. */}
              <span
                className={cn(
                  'absolute inset-x-0 bottom-0 flex min-h-[66%] items-end justify-center bg-gradient-to-t from-black from-35% via-black/90 via-70% to-transparent px-0.5 pb-1 text-center font-display text-[10px] sm:px-1.5 sm:pb-1.5 sm:text-[12px] uppercase leading-tight tracking-wide transition-colors 2xl:text-[14px]',
                  active ? 'text-gold-light' : 'text-cream group-hover:text-gold',
                )}
              >
                {localizedName(dish, locale as Locale)}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
