const { ModuleFederationPlugin } = require("webpack").container;
const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require("path");

module.exports = {
  mode: "development",
  entry: "./src/main.ts",
  output: {
    publicPath: "http://127.0.0.1:6002/",
    path: path.resolve(__dirname, "dist"),
    filename: "[name].js",
    uniqueName: "productService",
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
      name: "productService",
      filename: "remoteEntry.js",
      exposes: {
        "./ProductCatalog": "./src/remotes/product-catalog.entry.ts",
        "./ProductDetail": "./src/remotes/product-detail.entry.ts",
      },
    }),
    new HtmlWebpackPlugin({
      template: "./src/index.html",
    }),
  ],
  devServer: {
    port: 6002,
    historyApiFallback: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
};
