/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  webpack: (config, { dev }) => {
    if (dev) {
      // Avoid Windows PackFileCacheStrategy ENOENT rename race warnings
      config.cache = { type: "memory" };
    }
    return config;
  },
};

export default nextConfig;
