import { Link } from 'react-router-dom'
import CurvedLoop from '@/components/CurvedLoop'
import { Icon } from '@/components/Icon'
import { CandyButton } from '@/components/ui/CandyButton'

const TEASER_CARDS = [
  {
    to: '/about',
    title: 'About',
    description: 'Discover the story behind the code and the coffee.',
    icon: 'face',
    accent: 'bg-primary',
    color: 'text-primary',
  },
  {
    to: '/works',
    title: 'Works',
    description: 'A curated showcase of pixels and logic in harmony.',
    icon: 'terminal',
    accent: 'bg-secondary',
    color: 'text-secondary',
    bg: 'bg-surface-container-low',
  },
  {
    to: '/contact',
    title: 'Contact',
    description: "Let's start a conversation about your next project.",
    icon: 'mail',
    accent: 'bg-tertiary',
    color: 'text-tertiary',
  },
]

export function HomePage() {
  return (
    <>
      <div className="dot-grid text-outline-variant/30 absolute top-40 left-10 hidden h-24 w-24 lg:block" />
      <div className="absolute top-[50%] right-[-5%] hidden h-32 w-32 rounded-full bg-secondary-container/20 blur-3xl lg:block" />

      <section className="page-container relative flex min-h-[70vh] flex-col items-center justify-between gap-16 md:flex-row md:gap-10">
        <div className="z-10 order-2 flex-1 text-center md:order-1 md:text-left">
          <div className="relative mb-6 inline-block">
            <div className="absolute -top-4 -left-6 -z-10 h-16 w-16 rounded-full border-2 border-on-background bg-tertiary-fixed-dim opacity-80 shadow-sticker" />
            <h1 className="text-display text-on-background leading-tight">
              HI HERE IS <br />
              <span className="text-primary italic">LONGLONG</span>
            </h1>
          </div>
          <p className="text-body-lg mx-auto mb-10 max-w-lg text-on-surface-variant md:mx-0">
            I build digital playgrounds and tactile experiences. Merging
            Neo-Brutalism with high-octane engineering to create products that
            feel like stickers.
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <CandyButton to="/contact" icon="arrow_forward">
              Contact Me
            </CandyButton>
          </div>
          <div className="mt-16 hidden gap-6 opacity-40 md:flex">
            <div className="h-4 w-4 rotate-12 rounded-sm border border-on-background bg-secondary" />
            <div className="h-4 w-4 -rotate-12 rounded-full border border-on-background bg-tertiary" />
            <div className="h-4 w-4 rotate-45 border border-on-background bg-primary-container" />
          </div>
        </div>

        <div className="order-1 flex flex-1 items-center justify-center md:order-2">
          <div className="relative h-72 w-72 md:h-[450px] md:w-[450px]">
            <div className="blob-shape absolute inset-0 overflow-hidden border-2 border-on-background bg-surface-container-high shadow-[8px_8px_0_0_#1e293b]">
              <div className="dot-grid text-outline-variant/20 absolute inset-0" />
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-display text-[8rem] text-primary/30 md:text-[10rem]">
                  LL
                </span>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 z-20 flex rotate-6 items-center gap-2 rounded-xl border-2 border-on-background bg-secondary-fixed p-3 shadow-sticker">
              <Icon name="palette" filled className="text-on-secondary-fixed-variant" />
              <span className="font-display text-label-md tracking-tight uppercase">
                Stay Creative
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-t-2 border-on-background bg-primary-container py-6 md:py-8"
        aria-label="Featured marquee"
      >
        <CurvedLoop
          marqueeText="DESIGN ✦ CODE ✦ CREATE ✦ PLAY ✦"
          speed={2}
          curveAmount={400}
          direction="right"
          interactive
          className="curved-loop-brand"
        />
      </section>

      <section className="page-container py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {TEASER_CARDS.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className={`group relative border-2 border-on-background p-10 shadow-sticker transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#1e293b] ${card.bg ?? 'bg-white'}`}
            >
              <div className={`absolute top-0 left-0 h-2 w-full ${card.accent}`} />
              <div className={`mb-4 flex items-center gap-2 ${card.color}`}>
                <Icon name={card.icon} className="text-headline-sm" />
                <h3 className="text-headline-sm">{card.title}</h3>
              </div>
              <p className="text-body-md text-on-surface-variant">{card.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
