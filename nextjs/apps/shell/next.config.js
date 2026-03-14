const { NextFederationPlugin } = require("@module-federation/nextjs-mf");

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  transpilePackages: ["@microshop/shared"],
  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "shell",
        filename: "static/chunks/remoteEntry.js",
        remotes: {
          authService: `authService@http://127.0.0.1:3001/_next/static/${
            isServer ? "ssr" : "chunks"
          }/remoteEntry.js`,
          productService: `productService@http://127.0.0.1:3002/_next/static/${
            isServer ? "ssr" : "chunks"
          }/remoteEntry.js`,
          cartService: `cartService@http://127.0.0.1:3003/_next/static/${
            isServer ? "ssr" : "chunks"
          }/remoteEntry.js`,
        },
        shared: {
          react: { singleton: true, eager: true, requiredVersion: false },
          "react-dom": { singleton: true, eager: true, requiredVersion: false },
        },
      })
    );
    return config;
  },
};
