module.exports = {
  resolve: {
    fallback: { "zlib": require.resolve("browserify-zlib"), 
              "https": false, 
               "constants": require.resolve("constants-browserify"),
               "util": require.resolve("util/"),
               "url": require.resolve("url"),
               "os": require.resolve("os-browserify/browser"),
               "http": require.resolve("stream-http"),
               "buffer": require.resolve("buffer/"),
               "assert": require.resolve("assert/")
                }, 
    extensions: [".js", ".jsx"]
  },
}

const NodePolyfillPlugin = require("node-polyfill-webpack-plugin");

module.exports = {
  chainWebpack: (config) => {
    config.plugin("polyfills").use(NodePolyfillPlugin);
  },
};
