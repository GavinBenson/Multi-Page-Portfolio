'use client'

import SectionReveal from './SectionReveal'
import ProjectCard from './ProjectCard'

const projects = [
  {
    title: 'Circabulb',
    description:
      'A local Windows app that makes Philips Hue Bluetooth bulbs follow the sun with an f.lux-style daily cycle, scenes, automations, and sun-driven desktop themes. No bridge or cloud required.',
    image: '/img/circabulb.png',
    gallery: ['/img/circabulb-lights.png', '/img/circabulb-desktop.png'],
    galleryLabels: ['Lights', 'Desktop mode'],
    techStack: ['Rust', 'egui', 'Bluetooth LE', 'Windows'],
    url: 'https://github.com/GavinBenson/circabulb',
  },
  {
    title: 'Zonelock',
    description:
      "A local Windows training app that holds your heart rate in a zone by continuously adjusting your smart trainer's ERG target, with structured workouts, climb routes, history, and recovery insights.",
    image: '/img/zonelock.png',
    gallery: ['/img/zonelock-workout.png', '/img/zonelock-route.png'],
    galleryLabels: ['Structured workout', 'Climb routes'],
    techStack: ['Rust', 'egui', 'BLE / FTMS', 'SQLite'],
    url: 'https://github.com/GavinBenson/zonelock',
  },
  {
    title: 'Merisma',
    description:
      'A dividend screener that ranks 2,000+ US payers with an adjustable seven-factor M-score, plus a private portfolio tracker for income, tax lots, and a buy plan.',
    image: '/img/merisma.png',
    gallery: ['/img/merisma-champions.png', '/img/merisma-points.png'],
    galleryLabels: ['Champions', 'Points view'],
    techStack: ['SvelteKit', 'TypeScript', 'Neon Postgres', 'Python'],
    url: 'https://merisma-smoky.vercel.app',
  },
  {
    title: 'Regimen',
    description:
      'A daily supplement routine tracker with stock alerts, evidence-graded stacks, lab results, and optional cloud sync across devices.',
    image: '/img/regimen.png',
    gallery: ['/img/regimen-stock.png', '/img/regimen-stacks.png'],
    galleryLabels: ['Stock check', 'Stacks'],
    techStack: ['Vanilla JS', 'Neon Auth', 'Postgres', 'Vercel'],
    url: 'https://www.my-regimen.app',
    fallbackUrl: 'https://supplement-tracker-omega-two.vercel.app',
  },
  {
    title: 'Energeia',
    description:
      'A personal health dashboard connecting nutrition, lifting, and cardio to longevity and bulk goals, with an MCP server that lets Claude coach from the data.',
    image: '/img/energeia.png',
    gallery: [
      '/img/energeia-nutrition.png',
      '/img/energeia-strength.png',
      '/img/energeia-score.png',
    ],
    galleryLabels: ['Nutrition', 'Strength', 'Longevity score'],
    techStack: ['SvelteKit', 'TypeScript', 'Neon Postgres', 'MCP'],
    url: 'https://energeia-delta.vercel.app',
  },
  {
    title: 'LeafScore',
    description:
      'A community tea-rating platform for discovering teas, logging tasting notes, and keeping a personal journal.',
    image: '/img/leafscore.png',
    gallery: ['/img/leafscore-browse.png', '/img/leafscore-brands.png'],
    galleryLabels: ['Browse teas', 'Brands'],
    techStack: ['Next.js', 'Drizzle', 'Neon', 'Stripe', 'Auth.js'],
    url: 'https://www.tea-ratings.com',
  },
  {
    title: 'Forge',
    description:
      'A structured workout tracker and program builder with offline set logging, training levels, PRs, and progress insights.',
    image: '/img/workout-app.png',
    gallery: ['/img/forge-today.png', '/img/forge-exercises.png'],
    galleryLabels: ['Log a set', 'Exercise library'],
    techStack: ['Next.js', 'Drizzle', 'Neon', 'Playwright', 'Motion'],
    url: 'https://workout-app-xi-jet.vercel.app',
  },
  {
    title: 'Eva Hoopes Real Estate',
    description:
      'A fully responsive, interactive real estate website built for a local agent.',
    image: '/img/1.png',
    gallery: ['/img/2.png', '/img/3.png'],
    galleryLabels: ['Sold listings', 'Buyer resources'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://www.evahoopes.com/',
  },
]

export default function ProjectsGrid() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 lg:py-40">
      <SectionReveal>
        <h2
          className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-12"
          style={{ color: 'var(--text-primary)' }}
        >
          Projects
        </h2>
      </SectionReveal>

      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <SectionReveal key={project.title} delay={i * 0.08} className="h-full">
            <ProjectCard {...project} />
          </SectionReveal>
        ))}
      </div>
    </section>
  )
}
