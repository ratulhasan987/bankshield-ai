/** Static mockup: exports plain HTML so it can be deployed to Vercel / Netlify / GitHub Pages. */
const nextConfig = { output: 'export', images: { unoptimized: true }, trailingSlash: true };
export default nextConfig;
