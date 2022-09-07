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
         extensions: ['', ".js", ".jsx"],
  module: {
      loaders: [
         {
           test: /\.jsx?$/,
           loader: 'babel',
           exclude: /node_modules/,
           query: {
           cacheDirectory: true,
           presets: ['react', 'es2015']
          }
         }
       ]
     }
    },
}

const NodePolyfillPlugin = require("node-polyfill-webpack-plugin");

module.exports = {
  chainWebpack: (config) => {
    config.plugin("polyfills").use(NodePolyfillPlugin);
  },
};

// module.exports = {
//   entry: './app/assets/frontend/main.jsx',
//   output: {
//     path: __dirname + '/app/assets/javascripts',
//     filename: 'bundle.js'
//   },
//   resolve: {
//     extensions: ['', '.js', '.jsx']
//   },
//   module: {
//     loaders: [
//       {
//         test: /\.jsx?$/,
//         loader: 'babel',
//         exclude: /node_modules/,
//         query: {
//           cacheDirectory: true,
//           presets: ['react', 'es2015']
//         }
//       }
//     ]
//   }
// }