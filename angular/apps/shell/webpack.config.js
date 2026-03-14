const { ModuleFederationPlugin } = require("webpack").container;
const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require("path");

module.exports = {
  mode: "development",
  entry: "./src/main.ts",
  output: {
    publicPath: "http://127.0.0.1:6010/",
    path: path.resolve(__dirname, "dist"),
    filename: "[name].js",
    uniqueName: "shell",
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
      name: "shell",
      remotes: {
        authService: "authService@http://127.0.0.1:6001/remoteEntry.js",
        productService: "productService@http://127.0.0.1:6002/remoteEntry.js",
        cartService: "cartService@http://127.0.0.1:6003/remoteEntry.js",
      },
    }),
    new HtmlWebpackPlugin({
      template: "./src/index.html",
    }),
  ],
  devServer: {
    port: 6010,
    historyApiFallback: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
};
