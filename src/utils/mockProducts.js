/**
 * 商品相关数据
 */
import { svgImg } from './mockUtils'

// 商品图片
export const productImages = {
  1: svgImg(300, 300, '#007AFF', '#fff', 'iPhone'),
  2: svgImg(300, 300, '#999', '#fff', 'MacBook'),
  3: svgImg(300, 300, '#333', '#fff', 'AirPods'),
  4: svgImg(300, 300, '#000', '#fff', 'iPad'),
  5: svgImg(300, 300, '#FF2D55', '#fff', 'Apple Watch'),
  6: svgImg(300, 300, '#FF2D55', '#fff', 'HomePod'),
  7: svgImg(300, 300, '#5856D6', '#fff', 'Keyboard'),
  8: svgImg(300, 300, '#007AFF', '#fff', 'MagSafe')
}

// 商品基本信息
export const productInfo = {
  1: { goodsName: 'iPhone 15 Pro Max', sellingPrice: 8999, goodsCount: 1 },
  2: { goodsName: 'MacBook Pro 16英寸', sellingPrice: 17999, goodsCount: 1 },
  3: { goodsName: 'AirPods Pro 2', sellingPrice: 1699, goodsCount: 1 },
  4: { goodsName: 'iPad Pro 12.9英寸', sellingPrice: 7999, goodsCount: 1 },
  5: { goodsName: 'Apple Watch Ultra 2', sellingPrice: 5999, goodsCount: 1 },
  6: { goodsName: 'HomePod mini', sellingPrice: 599, goodsCount: 1 },
  7: { goodsName: 'Magic Keyboard', sellingPrice: 1999, goodsCount: 1 },
  8: { goodsName: 'MagSafe充电器', sellingPrice: 249, goodsCount: 1 }
}

// 所有商品详情数据，根据 goodsId 返回对应商品
export const allGoodsDetail = {
  1: {
    goodsId: 1,
    goodsName: 'iPhone 15 Pro Max',
    goodsIntro: 'A17 Pro芯片，钛金属设计，4800万像素主摄',
    originalPrice: 9999,
    sellingPrice: 8999,
    stockNum: 100,
    goodsDetailContent: '<p>iPhone 15 Pro Max 搭载 A17 Pro 芯片，采用 3nm 工艺制程，性能强劲。钛金属边框设计，更轻更坚固。4800万像素主摄系统，支持5倍光学变焦。6.7英寸超视网膜XDR显示屏，支持ProMotion自适应刷新率技术。</p><p>全新操作按钮取代静音开关，可自定义功能。USB-C接口支持USB 3速度，数据传输更快。</p>',
    goodsCoverImg: svgImg(600, 600, '#007AFF', '#fff', 'iPhone 15 Pro Max'),
    goodsCarouselList: [
      svgImg(600, 600, '#007AFF', '#fff', 'iPhone正面'),
      svgImg(600, 600, '#5856D6', '#fff', 'iPhone背面'),
      svgImg(600, 600, '#FF9500', '#fff', 'iPhone侧面')
    ],
    tag: '热销'
  },
  2: {
    goodsId: 2,
    goodsName: 'MacBook Pro 16英寸',
    goodsIntro: 'M3 Pro芯片，18小时续航',
    originalPrice: 19999,
    sellingPrice: 17999,
    stockNum: 50,
    goodsDetailContent: '<p>MacBook Pro 16英寸 搭载 M3 Pro 芯片，性能提升显著。Liquid Retina XDR 显示屏，1600 尼特峰值亮度。长达 18 小时电池续航，MagSafe 充电。支持 Wi-Fi 6E 和蓝牙 5.3。配备三个 Thunderbolt 4 端口。</p>',
    goodsCoverImg: svgImg(600, 600, '#999', '#fff', 'MacBook Pro'),
    goodsCarouselList: [
      svgImg(600, 600, '#999', '#fff', 'MacBook正面'),
      svgImg(600, 600, '#666', '#fff', 'MacBook侧面'),
      svgImg(600, 600, '#333', '#fff', 'MacBook接口')
    ],
    tag: '新品'
  },
  3: {
    goodsId: 3,
    goodsName: 'AirPods Pro 2',
    goodsIntro: '主动降噪，空间音频',
    originalPrice: 1999,
    sellingPrice: 1699,
    stockNum: 200,
    goodsDetailContent: '<p>AirPods Pro 2 搭载 H2 芯片，主动降噪能力提升至上一代的两倍。自适应透明模式，通透模式更加智能。个性化空间音频带来沉浸式聆听体验。触控操作，上下轻扫调节音量。MagSafe 充电盒支持精确查找。</p>',
    goodsCoverImg: svgImg(600, 600, '#333', '#fff', 'AirPods Pro'),
    goodsCarouselList: [
      svgImg(600, 600, '#333', '#fff', 'AirPods正面'),
      svgImg(600, 600, '#555', '#fff', 'AirPods侧面'),
      svgImg(600, 600, '#111', '#fff', '充电盒')
    ],
    tag: '推荐'
  },
  4: {
    goodsId: 4,
    goodsName: 'iPad Pro 12.9英寸',
    goodsIntro: 'M2芯片，Liquid视网膜屏',
    originalPrice: 8999,
    sellingPrice: 7999,
    stockNum: 80,
    goodsDetailContent: '<p>iPad Pro 12.9英寸 搭载 M2 芯片，8 核 CPU 和 10 核 GPU。Liquid 视网膜 XDR 显示屏，支持 ProMotion 自适应刷新率。支持 Apple Pencil 悬停功能。雷雳 / USB 4 端口，超高速数据传输。</p>',
    goodsCoverImg: svgImg(600, 600, '#000', '#fff', 'iPad Pro'),
    goodsCarouselList: [
      svgImg(600, 600, '#000', '#fff', 'iPad正面'),
      svgImg(600, 600, '#333', '#fff', 'iPad侧面'),
      svgImg(600, 600, '#666', '#fff', 'iPad背面')
    ],
    tag: '热销'
  },
  5: {
    goodsId: 5,
    goodsName: 'Apple Watch Ultra 2',
    goodsIntro: '钛金属表壳，100米防水',
    originalPrice: 6499,
    sellingPrice: 5999,
    stockNum: 60,
    goodsDetailContent: '<p>Apple Watch Ultra 2 采用 49mm 钛金属表壳，坚固耐用。100 米防水等级，支持深海潜水。双频 GPS 精准定位。长达 36 小时电池续航，低功耗模式下可达 72 小时。支持血氧检测、心电图、心率预警等健康功能。</p>',
    goodsCoverImg: svgImg(600, 600, '#FF2D55', '#fff', 'Apple Watch'),
    goodsCarouselList: [
      svgImg(600, 600, '#FF9500', '#fff', 'Watch正面'),
      svgImg(600, 600, '#FF9500', '#fff', 'Watch侧面'),
      svgImg(600, 600, '#FF6B00', '#fff', 'Watch背面')
    ],
    tag: '新品'
  },
  6: {
    goodsId: 6,
    goodsName: 'HomePod mini',
    goodsIntro: '智能音箱，Siri助手',
    originalPrice: 749,
    sellingPrice: 599,
    stockNum: 150,
    goodsDetailContent: '<p>HomePod mini 身材小巧，声音超乎想象。360 度环绕音频，整个房间都能听到均匀一致的声音。Siri 智能助理，帮你处理日常事务。智能家居控制中枢，轻松管理所有智能设备。可组建立体声组合或多房间音频。</p>',
    goodsCoverImg: svgImg(600, 600, '#FF2D55', '#fff', 'HomePod mini'),
    goodsCarouselList: [
      svgImg(600, 600, '#FF2D55', '#fff', 'HomePod正面'),
      svgImg(600, 600, '#E0203A', '#fff', 'HomePod顶部'),
      svgImg(600, 600, '#FF6B8A', '#fff', 'HomePod侧面')
    ],
    tag: '推荐'
  },
  7: {
    goodsId: 7,
    goodsName: 'Magic Keyboard',
    goodsIntro: 'iPad专用键盘，触控板',
    originalPrice: 2399,
    sellingPrice: 1999,
    stockNum: 120,
    goodsDetailContent: '<p>Magic Keyboard 为 iPad Pro 带来出色的打字体验。内置触控板，支持多点触控手势。背光按键，1mm 键程，安静灵敏。悬浮式支架设计，角度调节自如。USB-C 端口可直通充电，释放 iPad 端口。</p>',
    goodsCoverImg: svgImg(600, 600, '#5856D6', '#fff', 'Magic Keyboard'),
    goodsCarouselList: [
      svgImg(600, 600, '#5856D6', '#fff', '键盘正面'),
      svgImg(600, 600, '#7B79E0', '#fff', '键盘侧面'),
      svgImg(600, 600, '#4240B0', '#fff', '键盘折叠')
    ],
    tag: '推荐'
  },
  8: {
    goodsId: 8,
    goodsName: 'MagSafe充电器',
    goodsIntro: '15W无线快充',
    originalPrice: 329,
    sellingPrice: 249,
    stockNum: 300,
    goodsDetailContent: '<p>MagSafe 充电器提供高达 15W 的无线充电功率。磁吸对齐，确保充电效率。兼容所有支持 MagSafe 的 iPhone 设备。也可为 AirPods 和其他支持 Qi 无线充电的设备充电。</p>',
    goodsCoverImg: svgImg(600, 600, '#007AFF', '#fff', 'MagSafe'),
    goodsCarouselList: [
      svgImg(600, 600, '#007AFF', '#fff', 'MagSafe正面'),
      svgImg(600, 600, '#5856D6', '#fff', 'MagSafe侧面'),
      svgImg(600, 600, '#FF9500', '#fff', 'MagSafe背面')
    ],
    tag: '热销'
  }
}