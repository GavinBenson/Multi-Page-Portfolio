'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export interface LightboxImage {
  src: string
  alt: string
  label?: string
}

interface ImageLightboxProps {
  open: boolean
  images: LightboxImage[]
  initialIndex?: number
  title: string
  accentColor?: string
  onClose: () => void
}

const ease = [0.22, 1, 0.36, 1] as const

export default function ImageLightbox({
  open,
  images,
  initialIndex = 0,
  title,
  accentColor = 'var(--feature-accent)',
  onClose,
}: ImageLightboxProps) {
  const [index, setIndex] = useState(initialIndex)
  const [portalReady, setPortalReady] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  const titleId = useId()

  const safeIndex = images.length
    ? Math.min(Math.max(index, 0), images.length - 1)
    : 0
  const current = images[safeIndex]

  const showPrevious = useCallback(() => {
    setIndex((value) => (value - 1 + images.length) % images.length)
  }, [images.length])

  const showNext = useCallback(() => {
    setIndex((value) => (value + 1) % images.length)
  }, [images.length])

  useEffect(() => setPortalReady(true), [])

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (open) {
      setIndex(Math.min(Math.max(initialIndex, 0), Math.max(images.length - 1, 0)))
    }
  }, [open, initialIndex, images.length])

  useEffect(() => {
    if (!open) return

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    const previousOverflow = document.body.style.overflow
    const previousPadding = document.body.style.paddingRight
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showPrevious()
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        showNext()
        return
      }

      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )

      if (focusable.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPadding
      if (previousFocus?.isConnected) previousFocus.focus()
    }
  }, [open, showNext, showPrevious])

  if (!portalReady || !current) return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => onCloseRef.current()}
          className="fixed inset-0 z-[10000] flex items-center justify-center overflow-y-auto bg-[#03050b]/95 p-3 py-4 backdrop-blur-xl sm:p-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 opacity-80"
            style={{
              background: `radial-gradient(circle at 50% 12%, color-mix(in srgb, ${accentColor} 16%, transparent), transparent 44%)`,
            }}
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, scale: 0.965, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.3, ease }}
            className="relative z-10 my-auto flex w-full max-w-[1380px] flex-col outline-none"
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <div className="flex min-w-0 items-center gap-3">
                <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[11px] font-semibold text-white/80 sm:flex">
                  {String(safeIndex + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
                    {title}
                  </p>
                  <p
                    id={titleId}
                    className="truncate text-sm font-semibold text-white"
                  >
                    {current.label ?? `Screenshot ${safeIndex + 1}`}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span
                  aria-live="polite"
                  className="mr-1 text-[11px] font-medium tabular-nums text-white/50"
                >
                  {safeIndex + 1} / {images.length}
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    onCloseRef.current()
                  }}
                  aria-label="Close image viewer"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-white/80 transition-all duration-200 hover:border-white/30 hover:bg-white/15 hover:text-white"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 3L11 11M11 3L3 11"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="hidden sm:inline">Close</span>
                </button>
              </div>
            </div>

            <div className="relative flex w-full items-center justify-center">
              <motion.div
                key={current.src}
                initial={{ opacity: 0.3, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.24, ease }}
                className="relative inline-flex max-w-full justify-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.src}
                  alt={current.alt}
                  draggable={false}
                  className="block h-auto max-h-[70vh] w-auto max-w-full select-none rounded-[18px] border border-white/10 bg-[#f5f4f0] object-contain shadow-[0_36px_100px_-28px_rgba(0,0,0,0.9)] sm:max-h-[73vh]"
                />
              </motion.div>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous screenshot"
                    className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/55 text-white shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/80 sm:left-4 sm:h-11 sm:w-11"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M11 4.5L6.25 9L11 13.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next screenshot"
                    className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/55 text-white shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/80 sm:right-4 sm:h-11 sm:w-11"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M7 4.5L11.75 9L7 13.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] font-medium tracking-wide text-white/45">
                  Use ← → to browse · Esc to close
                </p>
                <div className="flex max-w-full gap-2 overflow-x-auto p-1 sm:justify-end">
                  {images.map((image, imageIndex) => {
                    const active = imageIndex === safeIndex
                    return (
                      <button
                        key={image.src}
                        type="button"
                        onClick={() => setIndex(imageIndex)}
                        aria-label={`View ${image.label ?? `screenshot ${imageIndex + 1}`}`}
                        aria-pressed={active}
                        className={`relative h-12 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all duration-200 hover:-translate-y-0.5 hover:opacity-100 ${
                          active ? 'opacity-100' : 'opacity-55'
                        }`}
                        style={{
                          borderColor: active ? accentColor : 'transparent',
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={image.src}
                          alt=""
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
