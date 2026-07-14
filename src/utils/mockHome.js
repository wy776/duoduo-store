/**
 * 首页数据 - Home.vue 使用
 */
import { svgImg } from './mockUtils'

export const mockHomeData = {
  resultCode: 200,
  message: 'SUCCESS',
  data: {
    carousels: [
      { carouselUrl: svgImg(750, 400, '#1baeae', '#fff', '多多商城') },
      { carouselUrl: svgImg(750, 400, '#FF9500', '#fff', '新品上线') },
      { carouselUrl: svgImg(750, 400, '#007AFF', '#fff', '限时特惠') }
    ],
    hotGoodses: [
      {
        goodsId: 1,
        goodsName: 'iPhone 15 Pro Max',
        goodsIntro: 'A17 Pro芯片，钛金属设计',
        originalPrice: 9999,
        sellingPrice: 8999,
        goodsCoverImg: svgImg(300, 300, '#007AFF', '#fff', 'iPhone 15'),
        tag: '热销'
      },
      {
        goodsId: 2,
        goodsName: 'MacBook Pro 16英寸',
        goodsIntro: 'M3 Pro芯片，18小时续航',
        originalPrice: 19999,
        sellingPrice: 17999,
        goodsCoverImg: svgImg(300, 300, '#999', '#fff', 'MacBook'),
        tag: '新品'
      },
      {
        goodsId: 3,
        goodsName: 'AirPods Pro 2',
        goodsIntro: '主动降噪，空间音频',
        originalPrice: 1999,
        sellingPrice: 1699,
        goodsCoverImg: svgImg(300, 300, '#333', '#fff', 'AirPods'),
        tag: '推荐'
      },
      {
        goodsId: 4,
        goodsName: 'iPad Pro 12.9英寸',
        goodsIntro: 'M2芯片，Liquid视网膜屏',
        originalPrice: 8999,
        sellingPrice: 7999,
        goodsCoverImg: svgImg(300, 300, '#000', '#fff', 'iPad Pro'),
        tag: '热销'
      }
    ],
    newGoodses: [
      {
        goodsId: 5,
        goodsName: 'Apple Watch Ultra 2',
        goodsIntro: '钛金属表壳，100米防水',
        originalPrice: 6499,
        sellingPrice: 5999,
        goodsCoverImg: svgImg(300, 300, '#FF2D55', '#fff', 'Apple Watch'),
        tag: '新品'
      },
      {
        goodsId: 6,
        goodsName: 'HomePod mini',
        goodsIntro: '智能音箱，Siri助手',
        originalPrice: 749,
        sellingPrice: 599,
        goodsCoverImg: svgImg(300, 300, '#FF2D55', '#fff', 'HomePod'),
        tag: '推荐'
      }
    ],
    recommendGoodses: [
      {
        goodsId: 7,
        goodsName: 'Magic Keyboard',
        goodsIntro: 'iPad专用键盘，触控板',
        originalPrice: 2399,
        sellingPrice: 1999,
        goodsCoverImg: svgImg(300, 300, '#5856D6', '#fff', '键盘'),
        tag: '推荐'
      },
      {
        goodsId: 8,
        goodsName: 'MagSafe充电器',
        goodsIntro: '15W无线快充',
        originalPrice: 329,
        sellingPrice: 249,
        goodsCoverImg: svgImg(300, 300, '#007AFF', '#fff', 'MagSafe'),
        tag: '热销'
      }
    ]
  }
}