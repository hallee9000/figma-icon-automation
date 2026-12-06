const HtmlWebpackPlugin = require('html-webpack-plugin')
const path = require('node:path')

class InlinePluginUI {
  apply(compiler) {
    compiler.hooks.compilation.tap('InlinePluginUI', compilation => {
      HtmlWebpackPlugin.getHooks(compilation).alterAssetTagGroups.tap('InlinePluginUI', tags => {
        const uiScript = tags.bodyTags.find(tag => tag.tagName === 'script' && tag.attributes.src === 'ui.js')
        if (!uiScript) {
          throw new Error('Could not find the Figma UI script to inline.')
        }

        const { source } = compilation.getAsset('ui.js')
        delete uiScript.attributes.src
        delete uiScript.attributes.defer
        uiScript.innerHTML = source.source().toString().replace(/<\/script/gi, '<\\/script')
        return tags
      })
    })
  }
}

module.exports = (_env, { mode }) => ({
  target: ['web', 'es2017'],
  // Figma's plugin sandbox does not support Webpack's eval-based source maps.
  devtool: mode === 'production' ? false : 'inline-source-map',
  entry: {
    code: './src/code.ts',
    ui: './src/ui.tsx',
  },
  module: {
    rules: [{ test: /\.tsx?$/, use: 'ts-loader', exclude: /node_modules/ }],
  },
  resolve: { extensions: ['.ts', '.tsx', '.js'] },
  output: {
    filename: '[name].js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '',
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/ui.html',
      filename: 'ui.html',
      chunks: ['ui'],
      inject: 'body',
    }),
    new InlinePluginUI(),
  ],
})
