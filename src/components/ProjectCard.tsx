import ProjectMedia from './ProjectMedia'
import FallbackLink from './FallbackLink'

interface ProjectCardProps {
  title: string
  description: string
  image: string
  gallery?: string[]
  galleryLabels?: string[]
  techStack: string[]
  url?: string
  fallbackUrl?: string
}

export default function ProjectCard({
  title,
  description,
  image,
  gallery,
  galleryLabels,
  techStack,
  url,
  fallbackUrl,
}: ProjectCardProps) {
  const isSourceLink = url?.includes('github.com') ?? false

  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 group border h-full flex flex-col"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'color-mix(in srgb, var(--text-secondary) 10%, transparent)',
      }}
    >
      <ProjectMedia
        title={title}
        image={image}
        gallery={gallery}
        galleryLabels={galleryLabels}
      />
      <div className="p-6 flex flex-1 flex-col">
        <h3
          className="text-lg font-semibold tracking-tight mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {title}
        </h3>
        <p
          className="text-sm leading-relaxed mb-4"
          style={{ color: 'var(--text-secondary)' }}
        >
          {description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 mb-4">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg)',
                color: 'var(--text-secondary)',
              }}
            >
              {tech}
            </span>
          ))}
        </div>
        {url && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {fallbackUrl ? (
              <FallbackLink
                primaryUrl={url}
                fallbackUrl={fallbackUrl}
                ariaLabel={`Visit ${title}`}
                className="inline-block px-4 py-2 rounded-md text-xs font-semibold no-underline transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--bg)',
                }}
              >
                Website
              </FallbackLink>
            ) : (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  isSourceLink ? `View ${title} on GitHub` : `Visit ${title}`
                }
                className="inline-block px-4 py-2 rounded-md text-xs font-semibold no-underline transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--bg)',
                }}
              >
                {isSourceLink ? 'GitHub' : 'Website'}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
