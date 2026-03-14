const { NextFederationPlugin } = require("@module-federation/nextjs-mf");

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  transpilePackages: ["@microshop/shared"],
  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "authService",
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./LoginForm": "./components/organisms/LoginForm",
          "./UserMenu": "./components/organisms/UserMenu",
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
