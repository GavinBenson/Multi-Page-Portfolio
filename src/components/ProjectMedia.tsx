'use client'

import Image from 'next/image'
import { useState } from 'react'

interface ProjectMediaProps {
  title: string
  image: string
  gallery?: string[]
}

const ease = 'ease-[cubic-bezier(0.22,1,0.36,1)]'

export default function ProjectMedia({
  title,
  image,
  gallery = [],
}: ProjectMediaProps) {
  const [open, setOpen] = useState(false)
  const hasGallery = gallery.length > 0
  const panelId = `project-media-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  return (
    <div
      className="relative aspect-video overflow-hidden"
      onPointerEnter={(event) => {
        if (hasGallery && event.pointerType === 'mouse') setOpen(true)
      }}
      onPointerLeave={(event) => {
        if (hasGallery && event.pointerType === 'mouse') setOpen(false)
      }}
    >
      <div
        className={`absolute inset-y-0 left-0 overflow-hidden transition-[width] duration-700 ${ease} ${
          open ? 'w-[63%]' : 'w-full'
        }`}
      >
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 640px) 600px, 100vw"
          className={`object-cover object-center transition-transform duration-700 ${
            open ? 'scale-100' : 'group-hover:scale-105'
          }`}
        />
      </div>

      {hasGallery && (
        <>
          <div
            id={panelId}
            aria-hidden={!open}
            className={`absolute inset-y-0 right-0 flex w-[37%] flex-col gap-1.5 p-1.5 pl-1.5 transition-all duration-700 ${ease} ${
              open
                ? 'translate-x-0 opacity-100'
                : 'pointer-events-none translate-x-7 opacity-0'
            }`}
          >
            {gallery.map((src, index) => (
              <div
                key={src}
                className="relative min-h-0 flex-1 overflow-hidden rounded-lg bg-black/15 ring-1 ring-white/10"
              >
                <Image
                  src={src}
                  alt={open ? `${title} — additional screenshot ${index + 1}` : ''}
                  fill
                  sizes="(min-width: 640px) 240px, 130px"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={
              open
                ? `Hide extra screenshots of ${title}`
                : `Show extra screenshots of ${title}`
            }
            className={`absolute z-10 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-black/65 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-black/85 ${
              open ? 'bottom-3 right-3 p-1.5' : 'bottom-2.5 right-2.5 px-2.5 py-1'
            }`}
          >
            {open ? (
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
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
  )
}
