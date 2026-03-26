/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'images.unsplash.com',
      'picsum.photos',
      'res.cloudinary.com',
      'framerusercontent.com',
    ],
  },
  // For static export (optional)
  // output: 'export',
  // distDir: 'dist',
}

module.exports = nextConfig
