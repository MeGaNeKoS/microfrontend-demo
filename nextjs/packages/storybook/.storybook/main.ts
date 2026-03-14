import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";

const config: StorybookConfig = {
  // Pull stories from ALL services - this is the MFE pattern:
  // one central Storybook aggregating components across domain boundaries
  stories: [
    "../../../apps/auth-service/components/**/*.stories.@(ts|tsx)",
    "../../../apps/product-service/components/**/*.stories.@(ts|tsx)",
    "../../../apps/cart-service/components/**/*.stories.@(ts|tsx)",
    "../stories/**/*.stories.@(ts|tsx)",
  ],
  // Note: the paths above reach into apps/ from packages/storybook/.storybook/
  // In a multi-repo setup, these would come from published packages instead

  addons: ["@storybook/addon-essentials"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  viteFinal(config) {
    config.plugins = config.plugins || [];
    config.plugins.push(tailwindcss());

    // Resolve @microshop/shared to the local package
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...config.resolve.alias,
      "@microshop/shared": require("path").resolve(
        __dirname,
        "../../shared/src/index.ts"
      ),
    };

    // Use automatic JSX runtime so components don't need `import React`
    config.esbuild = {
      ...config.esbuild,
      jsx: "automatic",
    };

    return config;
  },
};

export default config;
