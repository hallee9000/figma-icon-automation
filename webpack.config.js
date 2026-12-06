const HtmlWebpackPlugin = require('html-webpack-plugin')
const path = require('node:path')

class InlinePluginUI {
  apply(compiler) {
    compiler.hooks.compilation.tap('InlinePluginUI', compilation => {
      HtmlWebpackPlugin.getHooks(compilation).alterAssetTagGroups.tap('InlinePluginUI', tags => {
        const uiScript = tags.bodyTags.find(tag => tag.tagName === 'script' && tag.attributes.src === 'ui.js')
        const uiStyle = tags.headTags.find(tag => tag.tagName === 'link' && tag.attributes.href === 'ui.css')
        if (!uiScript || !uiStyle) {
          throw new Error('Could not find the Figma UI script and stylesheet to inline.')
        }

        const { source } = compilation.getAsset('ui.js')
        delete uiScript.attributes.src
        delete uiScript.attributes.defer
        uiScript.innerHTML = source.source().toString().replace(/<\/script/gi, '<\\/script')
        uiStyle.tagName = 'style'
        uiStyle.voidTag = false
        uiStyle.attributes = {}
        uiStyle.innerHTML = compilation.getAsset('ui.css').source.source().toString().replace(/<\/style/gi, '<\\/style')
        return tags
      })
    })
  }
}

module.exports = (_env, { mode }) => ({
  target: ['web', 'es2017'],
  // Figma's plugin sandbox does not support Webpack's eval-based source maps.
  devtool: mode === 'production' ? false : 'inline-source-map',
  experiments: { css: true },
  entry: {
    code: './src/code.ts',
    ui: './src/ui.tsx',
  },
  module: {
    rules: [
      { test: /\.tsx?$/, use: 'ts-loader', exclude: /node_modules/ },
      { test: /\.css$/, type: 'css/auto', use: 'postcss-loader' },
    ],
  },
  resolve: { extensions: ['.ts', '.tsx', '.js'] },
  output: {
    filename: '[name].js',
    cssFilename: '[name].css',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '',
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/ui.html',
      filename: 'ui.html',
      chunks: ['ui'],
      inject: 'body',
      // The inlined contents can change while the asset filenames stay the same.
      cache: false,
    }),
    new InlinePluginUI(),
  ],
})
