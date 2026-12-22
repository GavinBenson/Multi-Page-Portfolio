import createMDX from '@next/mdx'

const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  images: {
    qualities: [75, 95],
  },
}

const withMDX = createMDX({})

export default withMDX(nextConfig)
