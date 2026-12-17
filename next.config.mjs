/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/webp"], // no AVIF: converting it is much slower, and the first visitor waits for it
    // few widths = few conversions, and the same file is reused more often. No photo is wider than 2016px
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [128, 256, 384],
    minimumCacheTTL: 2678400, // keep converted images for 31 days
  },
  poweredByHeader: false,
  experimental: { inlineCss: true }, // CSS inside the HTML (build only): one network trip less before the first paint, about 0.3s on slow phones
};
export default nextConfig;
