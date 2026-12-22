'use client'

import Image from 'next/image'
import { useState } from 'react'

const screenshots = [
  {
    src: '/img/babel.png',
    alt: 'Babel home dashboard showing a book being read, reading tracks, yearly stats, and a polymath profile',
    label: 'Dashboard',
  },
  {
    src: '/img/babel-library.png',
    alt: 'Babel library view with a shelf of book covers',
    label: 'Library',
  },
  {
    src: '/img/babel-track.png',
    alt: 'Babel reading track for The Road to Gödel with progress and a book roadmap',
    label: 'Reading roads',
  },
  {
    src: '/img/babel-atlas.png',
    alt: 'Babel atlas constellation mapping books across fields of knowledge',
    label: 'Atlas',
  },
  {
    src: '/img/babel-stats.png',
    alt: 'Babel reading stats with books read, pages, ratings, and yearly trends',
    label: 'Stats',
  },
]

const ease = 'ease-[cubic-bezier(0.22,1,0.36,1)]'

export default function BabelGallery() {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const open = hovered || pinned

  return (
    <div
      className="group/gallery"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setHovered(false)
      }}
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-4 rounded-[36px] blur-2xl transition-opacity duration-700 ${ease} ${
            open ? 'opacity-90' : 'opacity-50'
          }`}
          style={{
            background:
              'linear-gradient(120deg, var(--feature-glow), transparent 46%, color-mix(in srgb, var(--accent-secondary) 9%, transparent))',
          }}
        />

        <div
          className="relative rounded-[26px] border p-2 sm:p-3"
          style={{
            borderColor: 'var(--feature-border)',
            backgroundColor: 'var(--feature-frame)',
            boxShadow: open
              ? '0 32px 90px -36px var(--feature-glow)'
              : '0 24px 70px -40px rgba(0, 0, 0, 0.55)',
            transition: 'box-shadow 700ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div
            id="babel-gallery"
            className={`relative overflow-hidden rounded-[18px] bg-[#f5f4f0] transition-[height] duration-700 ${ease} ${
              open
                ? 'h-[560px] sm:h-[580px] md:h-[620px] lg:h-[620px]'
                : 'h-[220px] sm:h-[370px] md:h-[460px] lg:h-[540px] xl:h-[620px]'
            }`}
          >
            <div
              className={`absolute inset-x-0 top-0 overflow-hidden transition-[height] duration-700 ${ease} ${
                open
                  ? 'h-[40%] sm:h-[43%] md:h-[46%] lg:h-[66%]'
                  : 'h-full'
              }`}
            >
              <Image
                src={screenshots[0].src}
                alt={screenshots[0].alt}
                fill
                sizes="(min-width: 1280px) 1120px, (min-width: 1024px) 900px, 100vw"
                className="object-cover object-top"
              />
            </div>

            <div
              id="babel-gallery-more"
              aria-hidden={!open}
              className={`absolute inset-x-0 bottom-0 grid grid-cols-2 gap-2 p-2 pt-0 transition-all duration-700 sm:gap-3 sm:p-3 sm:pt-0 lg:grid-cols-4 ${ease} ${
                open
                  ? 'h-[60%] translate-y-0 opacity-100 delay-150 sm:h-[57%] md:h-[54%] lg:h-[34%]'
                  : 'pointer-events-none h-[55%] translate-y-10 opacity-0'
              }`}
            >
              {screenshots.slice(1).map((shot, index) => (
                <div
                  key={shot.src}
                  className={`group/thumb relative min-h-0 overflow-hidden rounded-[12px] bg-[#f5f4f0] ring-1 ring-black/5 transition-all duration-500 sm:rounded-[14px] ${ease} ${
                    open
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-5 opacity-0'
                  }`}
                  style={{ transitionDelay: open ? `${180 + index * 70}ms` : '0ms' }}
                >
                  <Image
                    src={shot.src}
                    alt={open ? shot.alt : ''}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-contain object-center transition-transform duration-700 group-hover/thumb:scale-[1.035]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-2.5 pt-8 sm:p-3 sm:pt-10">
                    <span className="text-[11px] font-semibold tracking-wide text-white sm:text-xs">
                      {shot.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-1">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            {screenshots.map((shot, index) => (
              <span
                key={shot.src}
                className={`h-1 rounded-full transition-all duration-500 ${ease} ${
                  index === 0 && !open ? 'w-6' : 'w-3'
                }`}
                style={{
                  backgroundColor:
                    open || index === 0
                      ? 'var(--feature-accent)'
                      : 'var(--feature-border)',
                }}
              />
            ))}
          </span>
          <span
            className="text-xs font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="hidden sm:inline">
              {open ? 'Gallery open' : 'Hover to open'} · {screenshots.length} views
            </span>
            <span className="sm:hidden">
              {open ? 'Gallery open' : `${screenshots.length} views`}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            if (pinned) {
              setPinned(false)
              setHovered(false)
            } else {
              setPinned(true)
            }
          }}
          aria-expanded={open}
          aria-controls="babel-gallery"
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5"
          style={{
            borderColor: pinned ? 'transparent' : 'var(--feature-border)',
            backgroundColor: pinned ? 'var(--feature-accent)' : 'transparent',
            color: pinned ? 'var(--feature-accent-ink)' : 'var(--text-primary)',
          }}
        >
          {pinned ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <rect x="1.5" y="1.5" width="4.25" height="4.25" rx="1" stroke="currentColor" strokeWidth="1.25" />
              <rect x="8.25" y="1.5" width="4.25" height="4.25" rx="1" stroke="currentColor" strokeWidth="1.25" />
              <rect x="1.5" y="8.25" width="4.25" height="4.25" rx="1" stroke="currentColor" strokeWidth="1.25" />
              <rect x="8.25" y="8.25" width="4.25" height="4.25" rx="1" stroke="currentColor" strokeWidth="1.25" />
            </svg>
          )}
          {pinned ? 'Close gallery' : open ? 'Keep gallery open' : 'Explore gallery'}
        </button>
      </div>
    </div>
  )
}
