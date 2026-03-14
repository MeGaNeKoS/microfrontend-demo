import type { StorybookConfig } from "@storybook/html-vite";
import tailwindcss from "@tailwindcss/vite";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const config: StorybookConfig = {
  stories: [
    "../../../apps/auth-service/src/components/**/*.stories.ts",
    "../../../apps/product-service/src/components/**/*.stories.ts",
    "../../../apps/cart-service/src/components/**/*.stories.ts",
  ],
  addons: ["@storybook/addon-essentials"],
  framework: {
    name: "@storybook/html-vite",
    options: {},
  },
  viteFinal: async (config) => {
    config.plugins = config.plugins || [];
    config.plugins.push(tailwindcss());

    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...config.resolve.alias,
      shared: resolve(__dirname, "../../shared/src/index.ts"),
    };

    return config;
  },
};

export default config;
