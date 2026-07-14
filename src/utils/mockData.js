/**
 * Mock数据 - 后端API下线后使用
 * 数据结构完全匹配前端视图的期望
 * 所有图片使用内联SVG，无需外部网络
 *
 * 此文件为统一导出文件，所有数据已拆分到以下模块：
 * - mockUtils.js: 工具函数
 * - mockProducts.js: 商品相关数据
 * - mockStore.js: 响应式存储（购物车、用户、订单、地址）
 * - mockHome.js: 首页数据
 * - mockCategories.js: 商品分类数据
 */

// 导出工具函数
export { svgImg } from './mockUtils'

// 导出商品相关数据
export { productImages, productInfo, allGoodsDetail } from './mockProducts'

// 导出响应式存储及辅助函数
export { mockStore, mockSuccess, mockLogin, mockRegister, mockFail,
  getGoodsDetailById, searchGoods, getGoodsByCategory,
  mockGoodsDetail, mockSearchResult } from './mockStore'

// 导出首页数据
export { mockHomeData } from './mockHome'

// 导出分类数据
export { mockCategories } from './mockCategories'