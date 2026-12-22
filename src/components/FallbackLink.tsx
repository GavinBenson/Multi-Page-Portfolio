'use client'

import {
  useCallback,
  useRef,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from 'react'

interface FallbackLinkProps {
  primaryUrl: string
  fallbackUrl: string
  ariaLabel: string
  className: string
  style: CSSProperties
  children: ReactNode
}

export default function FallbackLink({
  primaryUrl,
  fallbackUrl,
  ariaLabel,
  className,
  style,
  children,
}: FallbackLinkProps) {
  const cached = useRef<{ url: string; until: number } | null>(null)
  const pending = useRef<Promise<string> | null>(null)

  const resolveDestination = useCallback(() => {
    if (cached.current && cached.current.until > Date.now()) {
      return Promise.resolve(cached.current.url)
    }
    if (pending.current) return pending.current

    const check = fetch('/api/regimen-link', { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Health check failed')
        return response.json()
      })
      .then((data) => {
        const destination =
          data?.url === primaryUrl || data?.url === fallbackUrl
            ? data.url
            : fallbackUrl
        cached.current = { url: destination, until: Date.now() + 15000 }
        return destination
      })
      .catch(() => fallbackUrl)
      .finally(() => {
        pending.current = null
      })

    pending.current = check
    return check
  }, [primaryUrl, fallbackUrl])

  const prefetch = useCallback(() => {
    resolveDestination().catch(() => {})
  }, [resolveDestination])

  async function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    event.preventDefault()
    const newTab = window.open('about:blank', '_blank')
    let destination = fallbackUrl

    try {
      destination = await resolveDestination()
    } catch {
      destination = fallbackUrl
    }

    if (newTab) {
      newTab.opener = null
      newTab.location.replace(destination)
    } else {
      window.location.assign(destination)
    }
  }

  return (
    <a
      href={primaryUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
      style={style}
      onPointerEnter={prefetch}
      onFocus={prefetch}
      onClick={handleClick}
    >
      {children}
    </a>
  )
}
