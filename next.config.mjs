/**
 * Static export for GitHub Pages (no server / no backend).
 *
 * `output: 'export'` makes `next build` emit a fully static site into `out/`.
 * For a GitHub *project* page the site is served from a sub-path
 * (https://<user>.github.io/<repo>/), so assets need a matching `basePath`.
 * The deploy workflow injects it automatically via NEXT_PUBLIC_BASE_PATH,
 * so nothing here is hard-coded. Local builds default to root ('').
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  trailingSlash: true,
  basePath,
  images: {
    // GitHub Pages can't run the Next image optimizer; serve images as-is.
    unoptimized: true,
  },
}

export default nextConfig
