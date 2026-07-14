/**
 * 购物车相关 - Mock模式，响应式数据存储
 */
import { mockStore, mockSuccess } from '../utils/mockData'

export function addCart(params) {
  mockStore.addToCart(params.goodsId)
  return Promise.resolve(mockSuccess)
}

export function modifyCart(params) {
  mockStore.updateCartCount(params.cartItemId, params.goodsCount)
  return Promise.resolve(mockSuccess)
}

export function getCart() {
  return Promise.resolve({ resultCode: 200, message: 'SUCCESS', data: [...mockStore.cartList] })
}

export function deleteCartItem(id) {
  mockStore.removeFromCart(id)
  return Promise.resolve(mockSuccess)
}

export function getByCartItemIds(params) {
  const items = mockStore.getCartItems(params.cartItemIds)
  return Promise.resolve({ resultCode: 200, message: 'SUCCESS', data: items })
}
