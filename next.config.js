/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  basePath: isProd ? '/lindseynclement.github.io' : '',
  output: "export",
  assetPrefix: "./",
};

module.exports = nextConfig;