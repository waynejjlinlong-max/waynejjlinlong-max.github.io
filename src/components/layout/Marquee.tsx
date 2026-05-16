import { Icon } from '../Icon'

const PHRASE = 'DESIGN · CODE · CREATE · PLAY'

function MarqueeTrack() {
  return (
    <div className="flex shrink-0 items-center gap-10 px-10 whitespace-nowrap">
      <span className="font-display text-headline-lg text-on-primary-container">
        {PHRASE}
      </span>
      <Icon name="star" className="filled text-headline-lg text-on-primary-container" />
      <span className="font-display text-headline-lg text-on-primary-container">
        {PHRASE}
      </span>
      <Icon name="star" className="filled text-headline-lg text-on-primary-container" />
      <span className="font-display text-headline-lg text-on-primary-container">
        {PHRASE}
      </span>
      <Icon name="star" className="filled text-headline-lg text-on-primary-container" />
    </div>
  )
}

export function Marquee() {
  return (
    <div className="overflow-hidden border-t-2 border-on-background bg-primary-container py-4">
      <div className="flex w-max animate-marquee">
        <MarqueeTrack />
        <MarqueeTrack />
      </div>
    </div>
  )
}
