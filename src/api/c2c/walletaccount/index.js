import request from '@/utils/request'

// 创建C2C用户钱包账户
export function createWalletAccount(data) {
  return request({
    url: '/c2c/wallet-account/create',
    method: 'post',
    data: data
  })
}

// 更新C2C用户钱包账户
export function updateWalletAccount(data) {
  return request({
    url: '/c2c/wallet-account/update',
    method: 'put',
    data: data
  })
}

// 删除C2C用户钱包账户
export function deleteWalletAccount(id) {
  return request({
    url: '/c2c/wallet-account/delete?id=' + id,
    method: 'delete'
  })
}

/** 批量删除C2C用户钱包账户 */
export function deleteWalletAccountList(ids) {
  return request({
    url: `/c2c/wallet-account/delete-list?ids=${ids.join(',')}`,
    method: 'delete'
  })
}

// 获得C2C用户钱包账户
export function getWalletAccount(id) {
  return request({
    url: '/c2c/wallet-account/get?id=' + id,
    method: 'get'
  })
}

// 获得C2C用户钱包账户分页
export function getWalletAccountPage(params) {
  return request({
    url: '/c2c/wallet-account/page',
    method: 'get',
    params
  })
}
// 导出C2C用户钱包账户 Excel
export function exportWalletAccountExcel(params) {
  return request({
    url: '/c2c/wallet-account/export-excel',
    method: 'get',
    params,
    responseType: 'blob'
  })
}