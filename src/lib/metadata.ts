import type { Metadata } from 'next'

export const siteMetadata: Metadata = {
  title: {
    default: 'Gavin Benson — Software Engineer',
    template: '%s | Gavin Benson',
  },
  description:
    'Software Engineer at an Inc. 5000 company, specializing in agentic PHP development and automation on platforms of scale.',
  keywords: [
    'Software Engineer',
    'agentic development',
    'PHP',
    'SQL',
    'AIDLC',
    'automation',
  ],
  authors: [{ name: 'Gavin Benson' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Gavin Benson Portfolio',
  },
}
