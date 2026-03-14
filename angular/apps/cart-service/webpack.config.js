const { ModuleFederationPlugin } = require("webpack").container;
const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require("path");

module.exports = {
  mode: "development",
  entry: "./src/main.ts",
  output: {
    publicPath: "http://127.0.0.1:6003/",
    path: path.resolve(__dirname, "dist"),
    filename: "[name].js",
    uniqueName: "cartService",
    clean: true,
  },
  resolve: {
    extensions: [".ts", ".js"],
    alias: {
      shared: path.resolve(__dirname, "../../packages/shared/src/index.ts"),
    },
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader", "postcss-loader"],
      },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "cartService",
      filename: "remoteEntry.js",
      exposes: {
        "./CartPage": "./src/remotes/cart-page.entry.ts",
        "./MiniCart": "./src/remotes/mini-cart.entry.ts",
        "./CheckoutPage": "./src/remotes/checkout-page.entry.ts",
      },
    }),
    new HtmlWebpackPlugin({
      template: "./src/index.html",
    }),
  ],
  devServer: {
    port: 6003,
    historyApiFallback: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
};
