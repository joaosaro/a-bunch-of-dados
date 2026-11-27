/** @type {import('next').NextConfig} */
const nextConfig = {
  // Share images read their fonts from disk; dynamic image routes need them traced.
  outputFileTracingIncludes: {
    '/opengraph-image': ['./assets/fonts/**'],
    '/**/opengraph-image*': ['./assets/fonts/**'],
  },
}

export default nextConfig
