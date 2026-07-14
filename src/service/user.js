/**
 * 用户相关 - Mock模式，响应式数据存储
 */
import { mockStore, mockLogin, mockRegister, mockSuccess } from '../utils/mockData'

export function getUserInfo() {
  return Promise.resolve({ resultCode: 200, message: 'SUCCESS', data: { ...mockStore.userInfo } })
}

export function EditUserInfo(params) {
  mockStore.updateUserInfo(params)
  return Promise.resolve(mockSuccess)
}

export function login(params) {
  return Promise.resolve(mockLogin(params))
}

export function logout() {
  return Promise.resolve(mockSuccess)
}

export function register(params) {
  return Promise.resolve(mockRegister(params))
}
