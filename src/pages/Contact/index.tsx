import type { FormEvent } from 'react'
import { CONTACT_CHANNELS } from '@/constants/about'
import CurvedLoop from '@/components/CurvedLoop'
import { Icon } from '@/components/Icon'

export function ContactPage() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  return (
    <div className="page-container relative flex-grow py-12 md:py-16">
      <div className="absolute top-20 right-[-40px] -z-10 h-32 w-32 rounded-full bg-secondary-container opacity-20 blur-xl" />
      <div className="absolute bottom-10 left-[-20px] -z-10 h-24 w-24 rotate-12 rounded-lg bg-tertiary-fixed-dim opacity-30" />
      <div className="absolute top-1/2 right-10 -z-10 h-12 w-12 rounded-full bg-primary-fixed shadow-sticker" />

      <div className="relative mb-16 flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="dot-grid-dark absolute top-1/2 left-1/2 h-12 w-[120%] -translate-x-1/2 -translate-y-1/2 opacity-30" />
          <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 border-on-background bg-surface-container-highest shadow-sticker">
            <Icon name="person" className="text-6xl text-primary" />
          </div>
        </div>
        <h1 className="text-display mb-2">Contact Me</h1>
        <p className="text-body-lg max-w-2xl text-on-surface-variant">
          Let&apos;s connect! Say hello — I&apos;d love to hear from you.
        </p>
      </div>

      <div className="mb-14">
        <CurvedLoop
          marqueeText={"Let's ✦ Connect ✦ Say ✦ Hello ✦"}
          speed={2}
          curveAmount={400}
          direction="right"
          interactive
          className="curved-loop-page"
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          {CONTACT_CHANNELS.map((channel) => (
            <div
              key={channel.platform}
              className="flex items-center gap-4 rounded-xl border-2 border-on-background bg-surface-container-lowest p-4 shadow-sticker transition-all shadow-sticker-hover"
            >
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-on-background ${channel.iconBg}`}
              >
                <Icon name={channel.icon} className={`text-3xl ${channel.iconColor}`} />
              </div>
              <div>
                <p className="text-headline-sm">{channel.platform}</p>
                <p className="text-body-md text-on-surface-variant">{channel.handle}</p>
              </div>
            </div>
          ))}
          <div className="mt-8 flex justify-center lg:justify-start">
            <div className="h-8 w-16 rotate-[-15deg] rounded-full bg-primary-container shadow-sticker" />
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border-2 border-on-background bg-surface-container-low p-8 shadow-sticker lg:col-span-7">
          <div className="absolute -top-6 -right-6 -z-0 h-20 w-20 rounded-full bg-secondary-container opacity-50" />
          <form
            className="relative z-10 space-y-6"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="font-display text-label-md uppercase text-on-surface-variant"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  className="input-field"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="font-display text-label-md uppercase text-on-surface-variant"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="hello@example.com"
                  className="input-field"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label
                htmlFor="message"
                className="font-display text-label-md uppercase text-on-surface-variant"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                className="input-field resize-y"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg border-2 border-on-background bg-primary py-4 font-display text-headline-sm text-on-primary shadow-sticker transition-all shadow-sticker-hover shadow-sticker-active"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
