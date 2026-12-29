/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Sanity resizes the photos, not Vercel. See the file below for why.
    loader: "custom",
    loaderFile: "./lib/sanity-image-loader.ts",
  },
};

export default nextConfig;
