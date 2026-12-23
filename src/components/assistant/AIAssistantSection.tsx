'use client'

import Image from 'next/image'
import { CalendarCheck, Gift, Leaf, Soup } from 'lucide-react'

import { useI18n } from '@/i18n/provider'
import { cn } from '@/lib/utils'
import { Container } from '@/components/ui/Container'
import { SectionFrame } from '@/components/ui/SectionFrame'
import { Footer } from '@/components/layout/Footer'
import { AIChatPanel } from './AIChatPanel'

const QUICK_CARDS = [
  { key: 'suggest', Icon: Soup },
  { key: 'diet', Icon: Leaf },
  { key: 'booking', Icon: CalendarCheck },
  { key: 'offers', Icon: Gift },
] as const

/**
 * AI Chef Assistant page section, matching mockup 6: the chef portrait centred
 * on a dark restaurant backdrop, intro copy and capability cards on the left,
 * and the live chat panel on the right.
 */
export function AIAssistantSection({
  /**
   * Mockup 6 is a single 16:9 frame containing the assistant *and* the footer.
   * `withFooter` fuses them: the assistant takes the upper band and the footer
   * is pinned to the bottom of the same frame.
   */
  withFooter = false,
}: {
  withFooter?: boolean
}) {
  const { t } = useI18n()

  return (
    <SectionFrame
      aria-labelledby="assistant-heading"
      className={cn('border-t border-gold/10', withFooter && 'lg:h-auto lg:min-h-[100svh]')}
      innerClassName={withFooter ? 'flex flex-col lg:h-auto lg:min-h-[100svh] lg:w-full lg:aspect-auto' : undefined}
    >
      {/* Restaurant backdrop */}
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/images/gallery/restaurant.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-background/85" />
      </div>

      <Container
        wide
        className={cn(
          'relative flex flex-col justify-center overflow-hidden py-10 lg:px-10 lg:py-6',
          withFooter ? 'flex-1 lg:pt-[80px]' : 'h-full py-14 lg:py-8',
        )}
      >
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] xl:gap-12">
          {/* ---- Left: intro + chef ---- */}
          <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            {/* Capped from xl so the copy and its cards stop short of the chef
                standing to their right, rather than running underneath him. */}
            <div className="xl:max-w-[520px] 2xl:max-w-[680px]">
              <p className="eyebrow">{t.assistant.title}</p>
              <h1
                id="assistant-heading"
                className="mt-2 font-display text-[30px] leading-tight text-cream sm:text-[38px]"
              >
                {t.assistant.heading}
              </h1>

              <div className="divider-lotus my-5 max-w-[300px]">
                <span aria-hidden className="text-sm">
                  ❦
                </span>
              </div>

              <p className="max-w-lg text-[14px] leading-relaxed text-muted">
                {t.assistant.intro}
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {QUICK_CARDS.map(({ key, Icon }) => (
                  <li key={key} className="card-lux card-lux-hover p-4 text-center">
                    <span className="mx-auto grid h-11 w-11 place-items-center rounded-full border border-gold/35 text-gold">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h2 className="mt-3 font-body text-[13px] font-semibold text-cream">
                      {t.assistant.quick[key].title}
                    </h2>
                    <p className="mt-1 text-[11.5px] leading-snug text-muted">
                      {t.assistant.quick[key].body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Below xl the chef sits inline beside the copy. From xl it is
                re-anchored to the footer line — see the absolute copy below. */}
            <div className="relative mx-auto w-[190px] shrink-0 self-end sm:w-[230px] xl:hidden">
              <Image
                src="/images/assistant/ai-chef.png"
                alt=""
                aria-hidden
                width={473}
                height={682}
                className="relative h-auto w-full drop-shadow-[0_24px_46px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>

          {/* ---- Right: chat ---- */}
          <AIChatPanel
            className={cn('w-full', withFooter ? 'h-[430px] lg:h-[470px]' : 'h-[560px] lg:h-[600px]')}
          />
        </div>

        {/* Chef standing on the footer line, exactly as in the reference: his
            base meets the footer's top border and the container clips whatever
            falls below it, so he reads as standing behind the footer rather
            than floating above it. */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 right-[440px] hidden w-[260px] xl:block 2xl:right-[470px] 2xl:w-[380px]"
        >
          <span className="absolute inset-x-0 bottom-0 block h-[38%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(216,174,99,0.20),transparent_70%)] blur-md" />
          <Image
            src="/images/assistant/ai-chef.png"
            alt=""
            width={473}
            height={682}
            priority
            className="relative h-auto w-full drop-shadow-[0_24px_46px_rgba(0,0,0,0.85)]"
          />
        </div>
      </Container>

      {withFooter && <Footer embedded />}
    </SectionFrame>
  )
}
