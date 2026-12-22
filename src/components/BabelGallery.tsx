'use client'

import Image from 'next/image'
import { useState } from 'react'
import ImageLightbox from './ImageLightbox'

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

function ExpandIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M8.5 1.5H12.5V5.5M12.3 1.7L8 6M5.5 12.5H1.5V8.5M1.7 12.3L6 8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function BabelGallery() {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)
  const open = hovered || pinned

  function openViewer(index: number) {
    if (index > 0) setPinned(true)
    setViewerIndex(index)
  }

  return (
    <>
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
              <button
                type="button"
                onClick={() => openViewer(0)}
                aria-label="Open the Babel dashboard screenshot in the image viewer"
                className={`group/main absolute inset-x-0 top-0 block w-full cursor-zoom-in overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--feature-accent)] transition-[height,border-radius] duration-700 ${ease} ${
                  open
                    ? 'h-[40%] rounded-b-[12px] sm:h-[43%] sm:rounded-b-[14px] md:h-[46%] lg:h-[66%]'
                    : 'h-full rounded-none'
                }`}
              >
                <Image
                  src={screenshots[0].src}
                  alt={screenshots[0].alt}
                  fill
                  sizes="(min-width: 1280px) 1120px, (min-width: 1024px) 900px, 100vw"
                  className="object-cover object-top transition-transform duration-700 group-hover/main:scale-[1.025]"
                />
                <span className="pointer-events-none absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover/main:opacity-100 group-focus-visible/main:opacity-100">
                  <ExpandIcon />
                  View larger
                </span>
              </button>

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
                    className={`relative min-h-0 transition-all duration-500 ${ease} ${
                      open
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-5 opacity-0'
                    }`}
                    style={{ transitionDelay: open ? `${180 + index * 70}ms` : '0ms' }}
                  >
                    <button
                      type="button"
                      tabIndex={open ? 0 : -1}
                      onClick={() => openViewer(index + 1)}
                      aria-label={`Enlarge the Babel ${shot.label} screenshot`}
                      className="group/thumb relative block h-full w-full cursor-zoom-in overflow-hidden rounded-[12px] bg-[#f5f4f0] text-left ring-1 ring-black/5 transition-all duration-300 ease-out hover:z-10 hover:scale-[1.045] hover:shadow-[0_18px_45px_-15px_rgba(0,0,0,0.65)] hover:ring-2 hover:ring-[var(--feature-accent)] focus-visible:z-10 focus-visible:scale-[1.045] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--feature-accent)] sm:rounded-[14px]"
                    >
                      <Image
                        src={shot.src}
                        alt={open ? shot.alt : ''}
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-contain object-center transition-transform duration-700 group-hover/thumb:scale-[1.04]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover/thumb:opacity-100 group-focus-visible/thumb:opacity-100"
                      >
                        <ExpandIcon />
                      </span>
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-2.5 pt-8 sm:p-3 sm:pt-10">
                        <span className="text-[11px] font-semibold tracking-wide text-white sm:text-xs">
                          {shot.label}
                        </span>
                      </span>
                    </button>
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
                {open ? 'Click any image to enlarge' : 'Hover to open'} ·{' '}
                {screenshots.length} views
              </span>
              <span className="sm:hidden">
                {open ? 'Tap an image to enlarge' : `${screenshots.length} views`}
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

      <ImageLightbox
        open={viewerIndex !== null}
        images={screenshots}
        initialIndex={viewerIndex ?? 0}
        title="Babel"
        onClose={() => setViewerIndex(null)}
      />
    </>
  )
}
