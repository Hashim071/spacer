/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/vi/**",
      },
      {
        protocol: "https",
        hostname: "api-v2.spa-cr.com",
      },
      // ✅ YEH NAYA BLOCK ADD KAREIN
      {
        protocol: "https",
        hostname: "www.bucketlistly.blog",
        pathname: "/**", // Allows any image path from this site
      },

      {
        protocol: "https",
        hostname: "cdn-dev.spa-cr.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
