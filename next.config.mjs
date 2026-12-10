/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api-aviralforreal.ctrlbits.com",
        pathname: "/media/**",
      },
    ],
  },
};

export default nextConfig;
