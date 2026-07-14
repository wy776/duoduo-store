/**
 * 首页数据 - Mock模式，不依赖后端API
 */
import { mockHomeData } from '../utils/mockData'

export function getHome() {
  return Promise.resolve(mockHomeData)
}
