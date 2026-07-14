/**
 * Mock数据工具函数
 */

// 生成内联SVG placeholder图片（完全不依赖外部网络）
export const svgImg = (w, h, bg, fg, text) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect width="${w}" height="${h}" fill="${bg}"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
      font-family="Arial,sans-serif" font-size="${Math.floor(h * 0.12)}" fill="${fg}">${text}</text>
  </svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}