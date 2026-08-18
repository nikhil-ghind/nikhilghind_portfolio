/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      // Short, shareable URL that serves the PDF with a sensible filename.
      {
        source: '/resume',
        destination: '/nikhil-ghind-resume.pdf',
      },
    ]
  },
}

module.exports = nextConfig
