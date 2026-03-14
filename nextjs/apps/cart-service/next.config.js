const { NextFederationPlugin } = require("@module-federation/nextjs-mf");

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  transpilePackages: ["@microshop/shared"],
  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "cartService",
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./CartPage": "./components/organisms/CartPage",
          "./CheckoutPage": "./components/organisms/CheckoutPage",
          "./MiniCart": "./components/organisms/MiniCart",
          "./manifest": "./manifest",
        },
        shared: {
          react: { singleton: true, eager: true, requiredVersion: false },
          "react-dom": { singleton: true, eager: true, requiredVersion: false },
        },
        extraOptions: {
          exposePages: false,
        },
      })
    );
    return config;
  },
};
