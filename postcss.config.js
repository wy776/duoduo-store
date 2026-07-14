// postcss.config.js
// 使用 postcss-px-to-viewport-8-plugin 将 px 转换为 vw/vh
export default {
  plugins: {
    'postcss-px-to-viewport-8-plugin': {
      viewportWidth: 375,
      viewportHeight: 667,
      unitPrecision: 5,
      viewportUnit: 'vw',
      selectorBlackList: ['.norem'],
      minPixelValue: 1,
      mediaQuery: false
    }
  }
}
