'use client'

import Image from 'next/image'
import { useState } from 'react'
import ImageLightbox, { type LightboxImage } from './ImageLightbox'

interface ProjectMediaProps {
  title: string
  image: string
  gallery?: string[]
  galleryLabels?: string[]
}

const ease = 'ease-[cubic-bezier(0.22,1,0.36,1)]'

function ExpandIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden="true">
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

export default function ProjectMedia({
  title,
  image,
  gallery = [],
  galleryLabels = [],
}: ProjectMediaProps) {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)
  const open = hovered || pinned
  const hasGallery = gallery.length > 0
  const panelId = `project-media-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  const images: LightboxImage[] = [
    { src: image, alt: title, label: 'Overview' },
    ...gallery.map((src, index) => ({
      src,
      alt: `${title} — additional screenshot ${index + 1}`,
      label: galleryLabels[index] ?? `Detail ${index + 1}`,
    })),
  ]

  function openViewer(index: number) {
    if (index > 0) setPinned(true)
    setViewerIndex(index)
  }

  return (
    <>
      <div
        className="relative aspect-video overflow-hidden"
        onPointerEnter={(event) => {
          if (hasGallery && event.pointerType === 'mouse') setHovered(true)
        }}
        onPointerLeave={(event) => {
          if (hasGallery && event.pointerType === 'mouse') setHovered(false)
        }}
      >
        <button
          type="button"
          onClick={() => openViewer(0)}
          aria-label={`Open the ${title} screenshot in the image viewer`}
          className={`group/main absolute inset-y-0 left-0 block cursor-zoom-in overflow-hidden text-left transition-[width,border-radius] duration-700 ${ease} ${
            open ? 'w-[63%] rounded-lg' : 'w-full rounded-none'
          }`}
        >
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 640px) 600px, 100vw"
            className={`object-cover transition-transform duration-700 group-hover/main:scale-[1.03] ${
              open ? 'object-center' : 'object-left-top'
            }`}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 top-2.5 hidden h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-300 group-hover/main:opacity-100 group-focus-visible/main:opacity-100 sm:flex"
          >
            <ExpandIcon />
          </span>
        </button>

        {hasGallery && (
          <>
            <div
              id={panelId}
              aria-hidden={!open}
              className={`absolute inset-y-0 right-0 flex w-[37%] flex-col gap-1.5 p-1.5 transition-all duration-700 ${ease} ${
                open
                  ? 'translate-x-0 opacity-100'
                  : 'pointer-events-none translate-x-7 opacity-0'
              }`}
            >
              {images.slice(1).map((shot, index) => (
                <button
                  key={shot.src}
                  type="button"
                  tabIndex={open ? 0 : -1}
                  onClick={() => openViewer(index + 1)}
                  aria-label={`Enlarge ${title} — additional screenshot ${index + 1}`}
                  className="group/thumb relative min-h-0 flex-1 cursor-zoom-in overflow-hidden rounded-lg bg-black/15 text-left ring-1 ring-white/10 transition-all duration-300 ease-out hover:z-10 hover:scale-[1.06] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)] hover:ring-2 hover:ring-[var(--accent)] focus-visible:z-10 focus-visible:scale-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Image
                    src={shot.src}
                    alt={open ? shot.alt : ''}
                    fill
                    sizes="(min-width: 640px) 240px, 130px"
                    className="object-cover object-top transition-transform duration-700 group-hover/thumb:scale-[1.07]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover/thumb:opacity-100 group-focus-visible/thumb:opacity-100"
                  >
                    <ExpandIcon />
                  </span>
                </button>
              ))}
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
              aria-controls={panelId}
              aria-label={
                pinned
                  ? `Hide extra screenshots of ${title}`
                  : open
                    ? `Keep extra screenshots of ${title} open`
                    : `Show extra screenshots of ${title}`
              }
              className={`absolute z-10 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-black/65 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-black/85 ${
                pinned ? 'bottom-3 right-3 p-1.5' : 'bottom-2.5 right-2.5 px-2.5 py-1'
              }`}
            >
              {pinned ? (
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              ) : open ? (
                <>
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M4.25 1.5H7.75L7.25 4.5L9.75 6.25V7H2.25V6.25L4.75 4.5L4.25 1.5Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
                    <path d="M6 7V10.5" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
                  </svg>
                  Pin
                </>
              ) : (
                <>
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <rect x="1" y="1" width="4" height="4" rx="0.8" stroke="currentColor" strokeWidth="1.2" />
                    <rect x="7" y="1" width="4" height="4" rx="0.8" stroke="currentColor" strokeWidth="1.2" />
                    <rect x="1" y="7" width="4" height="4" rx="0.8" stroke="currentColor" strokeWidth="1.2" />
                    <rect x="7" y="7" width="4" height="4" rx="0.8" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                  {gallery.length + 1} views
                </>
              )}
            </button>
          </>
        )}
      </div>

      <ImageLightbox
        open={viewerIndex !== null}
        images={images}
        initialIndex={viewerIndex ?? 0}
        title={title}
        accentColor="var(--accent)"
        onClose={() => setViewerIndex(null)}
      />
    </>
  )
}
