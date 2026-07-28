/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  serverExternalPackages: ['mongoose'],
  images: {
    // Untuk dynamic content yang di-upload runtime, disable Image Optimization
    // agar tidak ada cache conflict antara build time dan runtime
    unoptimized: true,
  },
  headers: async () => {
    return [
      {
        source: '/',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate, max-age=0',
          },
        ],
      },
      // Pastikan /uploads/* dapat di-akses langsung tanpa cache
      {
        source: '/uploads/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=3600',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
