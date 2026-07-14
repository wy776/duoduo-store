/**
 * 商品相关 - Mock模式，不依赖后端API
 */
import { mockCategories, mockGoodsDetail, mockSearchResult } from '../utils/mockData'

export function getDetail(id) {
  return Promise.resolve(mockGoodsDetail(id))
}

export function getCategory() {
  return Promise.resolve(mockCategories)
}

export function search(params) {
  return Promise.resolve(mockSearchResult(params))
}
