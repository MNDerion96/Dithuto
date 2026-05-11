/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/Dithuto",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ],
    unoptimized: true
  }
};

export default nextConfig;
