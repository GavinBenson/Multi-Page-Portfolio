import SectionReveal from './SectionReveal'
import BabelGallery from './BabelGallery'

const techStack = ['Next.js', 'TypeScript', 'D3.js', 'Neon Postgres']

const highlights = [
  {
    title: 'Read with intention',
    detail: 'Pace-aware progress, yearly goals, and what to read next.',
  },
  {
    title: 'Follow reading roads',
    detail: 'Curated tracks that thread books together into a bigger idea.',
  },
  {
    title: 'Map your polymathy',
    detail: 'A living atlas of the fields, books, and authors you explore.',
  },
]

export default function FeaturedProject() {
  return (
    <section
      id="featured"
      className="relative isolate overflow-hidden py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-16 h-[600px] w-[960px] -translate-x-1/2 rounded-full opacity-80 blur-[130px]"
          style={{
            background:
              'radial-gradient(closest-side, var(--feature-glow), transparent)',
          }}
        />
        <div
          className="absolute right-0 top-1/3 h-[320px] w-[320px] rounded-full opacity-50 blur-[120px]"
          style={{
            background:
              'radial-gradient(closest-side, color-mix(in srgb, var(--accent-secondary) 12%, transparent), transparent)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <SectionReveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{
                    borderColor: 'var(--feature-border)',
                    backgroundColor: 'var(--feature-wash)',
                    color: 'var(--feature-accent)',
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 1.5L9.55 5.95L14 7.5L9.55 9.05L8 13.5L6.45 9.05L2 7.5L6.45 5.95L8 1.5Z"
                      fill="currentColor"
                    />
                    <path
                      d="M13 11.25L13.6 12.9L15.25 13.5L13.6 14.1L13 15.75L12.4 14.1L10.75 13.5L12.4 12.9L13 11.25Z"
                      fill="currentColor"
                      opacity="0.7"
                    />
                  </svg>
                  Featured project
                </span>
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Personal knowledge OS
                </span>
              </div>

              <h2
                className="font-babel text-7xl sm:text-8xl lg:text-[7rem] leading-[0.82] tracking-[-0.03em]"
                style={{
                  backgroundImage:
                    'linear-gradient(115deg, var(--text-primary) 32%, var(--feature-accent) 125%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                Babel
              </h2>

              <p
                className="font-babel mt-4 text-2xl italic sm:text-3xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                A library for the road to polymathy.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-4 lg:items-end">
              <a
                href="https://babel-woad-pi.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Babel"
                className="group/cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold no-underline transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--feature-accent)',
                  color: 'var(--feature-accent-ink)',
                  boxShadow: '0 12px 36px -8px var(--feature-glow)',
                }}
              >
                Visit Babel
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                >
                  <path
                    d="M3.5 10.5L10.5 3.5M4.75 3.5H10.5V9.25"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <div className="flex flex-wrap gap-2 lg:justify-end">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border px-3 py-1 text-[11px] font-medium"
                    style={{
                      borderColor: 'var(--feature-border)',
                      backgroundColor: 'var(--feature-wash)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <div className="mt-8 grid items-start gap-8 lg:mt-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <p
              className="max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              Babel turns a reading list into a map of what you know. Set a
              yearly goal, follow curated reading roads, and watch your polymath
              profile take shape through a living atlas of books, authors, and
              ideas.
            </p>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {highlights.map((highlight, index) => (
                <div
                  key={highlight.title}
                  className="flex gap-3.5 border-b pb-4 last:border-b-0 last:pb-0 lg:border-b-0 lg:pb-0"
                  style={{ borderColor: 'var(--feature-border)' }}
                >
                  <span
                    className="font-babel text-2xl leading-none"
                    style={{ color: 'var(--feature-accent)' }}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {highlight.title}
                    </p>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {highlight.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.12} className="mt-10 lg:mt-12">
          <BabelGallery />
        </SectionReveal>
      </div>
    </section>
  )
}
