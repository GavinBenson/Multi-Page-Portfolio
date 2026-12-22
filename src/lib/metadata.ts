import type { Metadata } from 'next'

export const siteMetadata: Metadata = {
  title: {
    default: 'Gavin Benson — Software Engineer',
    template: '%s | Gavin Benson',
  },
  description:
    'Software Engineer specializing in end-to-end test strategy across SaaS, API, database, and mobile platforms.',
  keywords: [
    'Software Engineer',
    'test strategy',
    'automation testing',
    'Playwright',
    'Selenium',
    'software development',
  ],
  authors: [{ name: 'Gavin Benson' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Gavin Benson Portfolio',
  },
}
