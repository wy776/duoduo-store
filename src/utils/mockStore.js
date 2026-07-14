/**
 * Mock API 响应辅助函数
 */
import { allGoodsDetail } from './mockProducts'

export const mockSuccess = {
  resultCode: 200,
  message: 'SUCCESS'
}

export const mockLogin = (params) => {
  // Mock 用户验证：用户名和密码不为空即登录成功
  if (params && params.loginName && params.passwordMd5) {
    // 更新用户信息到mockStore
    mockStore.userInfo.loginName = params.loginName
    mockStore.userInfo.nickName = params.loginName
    mockStore.userInfo.userId = Date.now() // 使用时间戳作为临时用户ID
    
    return {
      resultCode: 200,
      message: 'SUCCESS',
      data: {
        token: 'MOCK_TOKEN_' + Date.now(),
        loginName: params.loginName,
        nickName: params.loginName // 使用用户名作为昵称
      }
    }
  }
  return {
    resultCode: 500,
    message: '用户名或密码错误'
  }
}

export const mockRegister = (params) => {
  // Mock 注册：用户名和密码不为空即注册成功
  if (params && params.loginName && params.password) {
    return {
      resultCode: 200,
      message: '注册成功'
    }
  }
  return {
    resultCode: 500,
    message: '注册失败，请填写完整信息'
  }
}

export const mockFail = {
  resultCode: 500,
  message: '操作失败'
}

// 获取商品详情
export const getGoodsDetailById = (goodsId) => {
  const goods = allGoodsDetail[goodsId]
  if (goods) {
    return Promise.resolve({
      resultCode: 200,
      message: 'SUCCESS',
      data: goods
    })
  }
  return Promise.resolve({
    resultCode: 404,
    message: '商品不存在'
  })
}

// 搜索商品
export const searchGoods = (keyword) => {
  const results = Object.values(allGoodsDetail).filter(g =>
    g.goodsName.includes(keyword) || g.goodsIntro.includes(keyword)
  )
  return Promise.resolve({
    resultCode: 200,
    message: 'SUCCESS',
    data: results
  })
}

// 获取分类下的商品
export const getGoodsByCategory = (categoryId) => {
  const results = Object.values(allGoodsDetail)
  return Promise.resolve({
    resultCode: 200,
    message: 'SUCCESS',
    data: results
  })
}

// 获取商品详情（用于 good.js）
export const mockGoodsDetail = (id) => {
  const goods = allGoodsDetail[id]
  if (goods) {
    return {
      resultCode: 200,
      message: 'SUCCESS',
      data: goods
    }
  }
  return {
    resultCode: 404,
    message: '商品不存在'
  }
}

// 搜索商品结果（用于 good.js）
export const mockSearchResult = (params) => {
  const keyword = params && params.keyword ? params.keyword.toLowerCase() : ''
  const pageNumber = params && params.pageNumber ? params.pageNumber : 1
  const pageSize = 10
  const allResults = Object.values(allGoodsDetail).filter(g =>
    !keyword || g.goodsName.toLowerCase().includes(keyword) || g.goodsIntro.toLowerCase().includes(keyword)
  )
  // 分页
  const start = (pageNumber - 1) * pageSize
  const end = start + pageSize
  const list = allResults.slice(start, end)
  return {
    resultCode: 200,
    message: 'SUCCESS',
    data: {
      list: list,
      totalPage: Math.ceil(allResults.length / pageSize)
    }
  }
}

/**
 * 响应式 Mock 数据存储
 * 所有写入操作都会真正改变这些数据，实现页面联动
 */
import { reactive } from 'vue'
import { productImages, productInfo } from './mockProducts'

let _cartItemIdCounter = 3

export const mockStore = reactive({
  // ---- 购物车 ----
  cartList: [
    { cartItemId: 1, goodsId: 1, goodsName: 'iPhone 15 Pro Max',
      goodsCoverImg: productImages[1], sellingPrice: 8999, goodsCount: 1 },
    { cartItemId: 2, goodsId: 2, goodsName: 'MacBook Pro 16英寸',
      goodsCoverImg: productImages[2], sellingPrice: 17999, goodsCount: 1 }
  ],

  addToCart(goodsId) {
    const exist = this.cartList.find(i => i.goodsId === goodsId)
    if (exist) {
      exist.goodsCount++
    } else {
      const info = productInfo[goodsId]
      if (info) {
        this.cartList.push({
          cartItemId: ++_cartItemIdCounter,
          goodsId,
          goodsName: info.goodsName,
          goodsCoverImg: productImages[goodsId],
          sellingPrice: info.sellingPrice,
          goodsCount: 1
        })
      }
    }
  },

  removeFromCart(cartItemId) {
    this.cartList = this.cartList.filter(i => i.cartItemId !== cartItemId)
  },

  updateCartCount(cartItemId, count) {
    const item = this.cartList.find(i => i.cartItemId === cartItemId)
    if (item) item.goodsCount = count
  },

  getCartItems(ids) {
    if (!ids) return this.cartList
    const idArr = typeof ids === 'string' ? ids.split(',') : ids.map(String)
    return this.cartList.filter(i => idArr.includes(String(i.cartItemId)))
  },

  // ---- 用户信息 ----
  userInfo: {
    userId: 1,
    loginName: 'testuser',
    nickName: '测试用户',
    introduceSign: '这是一个测试账号',
    address: '北京市朝阳区'
  },

  updateUserInfo(params) {
    if (params.nickName !== undefined) this.userInfo.nickName = params.nickName
    if (params.introduceSign !== undefined) this.userInfo.introduceSign = params.introduceSign
    if (params.passwordMd5 !== undefined) {
      // 密码修改（mock 环境下只记录）
      console.log('密码已修改（mock）')
    }
  },

  // ---- 订单列表 ----
  orders: [
    {
      orderId: 1, orderNo: 'MOCK20240101001', totalPrice: 8999,
      orderStatus: 0, orderStatusString: '待支付',
      createTime: '2026-06-01 10:00:00',
      newBeeMallOrderItemVOS: [{
        orderId: 1, goodsId: 1, goodsName: 'iPhone 15 Pro Max',
        goodsCoverImg: productImages[1], sellingPrice: 8999, goodsCount: 1
      }]
    },
    {
      orderId: 2, orderNo: 'MOCK20240102001', totalPrice: 17999,
      orderStatus: 3, orderStatusString: '已发货',
      createTime: '2026-06-02 14:00:00',
      newBeeMallOrderItemVOS: [{
        orderId: 2, goodsId: 2, goodsName: 'MacBook Pro 16英寸',
        goodsCoverImg: productImages[2], sellingPrice: 17999, goodsCount: 1
      }]
    }
  ],
  _orderIdCounter: 3,

  createOrder(cartItems, totalPrice) {
    const orderId = ++this._orderIdCounter
    const now = new Date()
    const orderNo = 'MOCK' + now.getFullYear() +
      String(now.getMonth() + 1).padStart(2, '0') +
      String(now.getDate()).padStart(2, '0') +
      String(now.getHours()).padStart(2, '0') +
      String(now.getMinutes()).padStart(2, '0') +
      String(now.getSeconds()).padStart(2, '0')
    this.orders.unshift({
      orderId,
      orderNo,
      totalPrice,
      orderStatus: 0,
      orderStatusString: '待支付',
      createTime: now.toLocaleString('zh-CN'),
      newBeeMallOrderItemVOS: cartItems.map(i => ({
        orderId,
        goodsId: i.goodsId,
        goodsName: i.goodsName,
        goodsCoverImg: i.goodsCoverImg,
        sellingPrice: i.sellingPrice,
        goodsCount: i.goodsCount
      }))
    })
    // 创建订单后清空购物车中已下单的商品
    const orderedIds = cartItems.map(i => i.cartItemId)
    this.cartList = this.cartList.filter(i => !orderedIds.includes(i.cartItemId))
    return orderNo
  },

  updateOrderStatus(orderNo, newStatus) {
    const statusMap = { pay: 1, confirm: 4, cancel: -1 }
    const stringMap = { 1: '待发货', 4: '交易完成', '-1': '已取消' }
    const order = this.orders.find(o => o.orderNo === orderNo)
    if (order) {
      const status = statusMap[newStatus]
      order.orderStatus = status
      order.orderStatusString = stringMap[status]
    }
  },

  // ---- 地址列表 ----
  addresses: [
    { addressId: 1, userName: '张三', userPhone: '13800138000',
      provinceName: '北京市', cityName: '北京市', regionName: '朝阳区',
      detailAddress: '建国路88号', defaultFlag: 1 },
    { addressId: 2, userName: '张三', userPhone: '13800138000',
      provinceName: '上海市', cityName: '上海市', regionName: '浦东新区',
      detailAddress: '陆家嘴金融中心', defaultFlag: 0 }
  ],
  _addressIdCounter: 3,

  getDefaultAddress() {
    return this.addresses.find(a => a.defaultFlag === 1) || this.addresses[0] || null
  },

  getAddressDetail(id) {
    return this.addresses.find(a => a.addressId === Number(id)) || null
  },

  addAddress(params) {
    const addr = {
      addressId: ++this._addressIdCounter,
      userName: params.userName,
      userPhone: params.userPhone,
      provinceName: params.provinceName,
      cityName: params.cityName,
      regionName: params.regionName,
      detailAddress: params.detailAddress,
      defaultFlag: params.defaultFlag || 0
    }
    if (addr.defaultFlag) {
      this.addresses.forEach(a => a.defaultFlag = 0)
    }
    this.addresses.push(addr)
  },

  editAddress(params) {
    const addr = this.addresses.find(a => a.addressId === Number(params.addressId))
    if (!addr) return
    if (params.userName !== undefined) addr.userName = params.userName
    if (params.userPhone !== undefined) addr.userPhone = params.userPhone
    if (params.provinceName !== undefined) addr.provinceName = params.provinceName
    if (params.cityName !== undefined) addr.cityName = params.cityName
    if (params.regionName !== undefined) addr.regionName = params.regionName
    if (params.detailAddress !== undefined) addr.detailAddress = params.detailAddress
    if (params.defaultFlag === 1) {
      this.addresses.forEach(a => a.defaultFlag = 0)
      addr.defaultFlag = 1
    }
  },

  deleteAddress(id) {
    this.addresses = this.addresses.filter(a => a.addressId !== Number(id))
  }
})