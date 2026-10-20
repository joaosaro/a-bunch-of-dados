/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    reactCompiler: false
  },
  // Share images read their fonts from disk; dynamic image routes need them traced.
  outputFileTracingIncludes: {
    '/opengraph-image': ['./assets/fonts/**'],
    '/**/opengraph-image*': ['./assets/fonts/**']
  }
}

export default nextConfig
