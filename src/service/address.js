/**
 * 地址相关 - Mock模式，响应式数据存储
 */
import { mockStore, mockSuccess } from '../utils/mockData'

export function addAddress(params) {
  mockStore.addAddress(params)
  return Promise.resolve(mockSuccess)
}

export function EditAddress(params) {
  mockStore.editAddress(params)
  return Promise.resolve(mockSuccess)
}

export function DeleteAddress(id) {
  mockStore.deleteAddress(id)
  return Promise.resolve(mockSuccess)
}

export function getDefaultAddress() {
  const addr = mockStore.getDefaultAddress()
  return Promise.resolve({ resultCode: 200, message: 'SUCCESS', data: addr ? { ...addr } : null })
}

export function getAddressList() {
  return Promise.resolve({ resultCode: 200, message: 'SUCCESS', data: [...mockStore.addresses] })
}

export function getAddressDetail(id) {
  const addr = mockStore.getAddressDetail(id)
  return Promise.resolve({ resultCode: 200, message: 'SUCCESS', data: addr ? { ...addr } : null })
}
