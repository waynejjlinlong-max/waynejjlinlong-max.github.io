import {
  ABOUT_INTRO,
  FUN_FACTS,
  SKILLS,
  TIMELINE,
} from '@/constants/about'
import CurvedLoop from '@/components/CurvedLoop'
import { Icon } from '@/components/Icon'

const SKILL_STYLES = {
  primary: 'border-primary-container text-primary',
  secondary: 'border-secondary text-secondary',
  tertiary: 'border-tertiary text-tertiary',
  mint: 'border-on-secondary-fixed-variant text-on-secondary-fixed-variant',
} as const

export function AboutPage() {
  return (
    <div className="page-container relative py-12 md:py-16">
      <div className="dot-grid-dark absolute top-20 right-0 -z-10 hidden h-48 w-48 md:block" />
      <div className="dot-grid-dark absolute bottom-40 left-0 -z-10 hidden h-32 w-32 md:block" />

      <header className="mb-10 text-center md:text-left">
        <h1 className="text-display squiggle-underline inline-block">About Me</h1>
      </header>

      <div className="mb-16">
        <CurvedLoop
          marqueeText="Be ✦ Creative ✦ With ✦ Design ✦ Code ✦"
          speed={2}
          curveAmount={400}
          direction="right"
          interactive
          className="curved-loop-page"
        />
      </div>

      <section className="mb-16 grid grid-cols-1 items-start gap-10 md:grid-cols-12">
        <div className="flex justify-center md:col-span-4">
          <div className="group relative">
            <div className="flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border-4 border-on-background bg-secondary-container shadow-[8px_8px_0_0_#1e293b] transition-transform group-hover:scale-105 md:h-80 md:w-80">
              <span className="font-display text-[6rem] text-on-secondary-container md:text-[8rem]">
                LL
              </span>
            </div>
            <div className="absolute -top-4 -right-4 rotate-12 rounded-lg border-2 border-on-background bg-tertiary-fixed px-4 py-2 font-display text-label-md shadow-sticker">
              Creative Soul
            </div>
          </div>
        </div>

        <div className="md:col-span-8">
          <div className="relative rounded-xl border-2 border-on-background bg-surface-container-lowest p-8 shadow-[8px_8px_0_0_#1e293b] md:p-10">
            <div className="absolute top-0 right-0 h-4 w-16 border-b-2 border-l-2 border-on-background bg-primary-container" />
            <div className="space-y-4">
              <p className="text-body-lg text-on-surface">{ABOUT_INTRO[0]}</p>
              <p className="text-body-md text-on-surface-variant">{ABOUT_INTRO[1]}</p>
              <p className="text-body-md text-on-surface-variant">{ABOUT_INTRO[2]}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-headline-lg mb-10">Toolbox &amp; Skills</h2>
        <div className="flex flex-wrap gap-4">
          {SKILLS.map((skill) => (
            <span
              key={skill.label}
              className={`rounded-full border-2 bg-surface-container-low px-4 py-2 font-display text-label-md ${SKILL_STYLES[skill.color]}`}
            >
              {skill.label}
            </span>
          ))}
        </div>
      </section>

      <section className="relative mb-16">
        <h2 className="text-headline-lg mb-10">The Journey</h2>
        <svg
          className="absolute top-40 left-0 -z-10 hidden h-32 w-full md:block"
          fill="none"
          viewBox="0 0 1200 100"
          aria-hidden
        >
          <path
            d="M50 50 C 300 50, 400 10, 600 50 C 800 90, 900 50, 1150 50"
            stroke="#1E293B"
            strokeDasharray="12 12"
            strokeWidth="4"
          />
        </svg>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {TIMELINE.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-lg border-2 border-on-background bg-surface-container-lowest shadow-sticker transition-transform hover:-translate-y-1"
            >
              <div className={`h-3 ${item.accent}`} />
              <div className="p-4">
                <span className={`font-display text-label-md mb-2 block ${item.textColor}`}>
                  {item.period}
                </span>
                <h3 className="text-headline-sm mb-2">{item.title}</h3>
                <p className="text-body-md text-on-surface-variant">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-headline-lg mb-10">Quick Bites</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {FUN_FACTS.map((fact) => (
            <div
              key={fact.title}
              className={`rounded-xl border-2 border-on-background p-4 shadow-sticker ${fact.bg}`}
            >
              <Icon name={fact.icon} className={`mb-2 ${fact.iconColor}`} />
              <h4 className="font-display text-label-md">{fact.title}</h4>
              <p className="text-body-md">{fact.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
