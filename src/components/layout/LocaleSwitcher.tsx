'use client'

import { locales, localeLabels } from '@/i18n/config'
import { useI18n } from '@/i18n/provider'
import { cn } from '@/lib/utils'

/** DE / EN / VI switch. Writes a preference cookie and refreshes the tree. */
export function LocaleSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, isSwitching } = useI18n()

  return (
    <div
      className={cn('flex items-center gap-0.5 text-[12.5px] sm:gap-1', isSwitching && 'opacity-60', className)}
      role="group"
      aria-label="Sprache / Language"
    >
      {locales.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && (
            <span aria-hidden className="mx-0 text-gold/35 sm:mx-1">
              |
            </span>
          )}
          <button
            type="button"
            onClick={() => setLocale(code)}
            aria-current={locale === code ? 'true' : undefined}
            className={cn(
              'rounded px-0.5 py-0.5 font-medium tracking-wider sm:px-1 transition-colors min-h-[40px] min-w-[24px] sm:min-w-[28px] lg:min-h-0 lg:min-w-0',
              locale === code ? 'text-gold-light' : 'text-cream/60 hover:text-gold',
            )}
          >
            {localeLabels[code]}
          </button>
        </span>
      ))}
    </div>
  )
}
