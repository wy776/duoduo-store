/**
 * 订单相关 - Mock模式，响应式数据存储
 */
import { mockStore, mockSuccess } from '../utils/mockData'

export function createOrder(params) {
  const { cartItemIds } = params
  const cartItems = mockStore.getCartItems(cartItemIds)
  const totalPrice = cartItems.reduce((sum, i) => sum + i.sellingPrice * i.goodsCount, 0)
  const orderNo = mockStore.createOrder(cartItems, totalPrice)
  return Promise.resolve({ resultCode: 200, message: 'SUCCESS', data: orderNo })
}

export function getOrderList(params) {
  let list = [...mockStore.orders]
  if (params && params.status !== undefined && params.status !== '') {
    list = list.filter(o => String(o.orderStatus) === String(params.status))
  }
  return Promise.resolve({
    resultCode: 200, message: 'SUCCESS',
    data: { list, totalPage: 1, total: list.length, currPage: 1 }
  })
}

export function getOrderDetail(id) {
  const order = mockStore.orders.find(o => String(o.orderNo) === String(id) || String(o.orderId) === String(id))
  if (order) {
    return Promise.resolve({ resultCode: 200, message: 'SUCCESS', data: { ...order } })
  }
  return Promise.resolve({ resultCode: 200, message: 'SUCCESS', data: mockStore.orders[0] })
}

export function cancelOrder(id) {
  mockStore.updateOrderStatus(id, 'cancel')
  return Promise.resolve(mockSuccess)
}

export function confirmOrder(id) {
  mockStore.updateOrderStatus(id, 'confirm')
  return Promise.resolve(mockSuccess)
}

export function payOrder(params) {
  mockStore.updateOrderStatus(params.orderNo, 'pay')
  return Promise.resolve(mockSuccess)
}
