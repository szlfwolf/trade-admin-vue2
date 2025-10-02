import request from '@/utils/request'

// 创建C2C交易表（买家接单生成的交易记录）
export function createTrade(data) {
  return request({
    url: '/c2c/trade/create',
    method: 'post',
    data: data
  })
}

// 更新C2C交易表（买家接单生成的交易记录）
export function updateTrade(data) {
  return request({
    url: '/c2c/trade/update',
    method: 'put',
    data: data
  })
}

// 删除C2C交易表（买家接单生成的交易记录）
export function deleteTrade(id) {
  return request({
    url: '/c2c/trade/delete?id=' + id,
    method: 'delete'
  })
}

/** 批量删除C2C交易表（买家接单生成的交易记录） */
export function deleteTradeList(ids) {
  return request({
    url: `/c2c/trade/delete-list?ids=${ids.join(',')}`,
    method: 'delete'
  })
}

// 获得C2C交易表（买家接单生成的交易记录）
export function getTrade(id) {
  return request({
    url: '/c2c/trade/get?id=' + id,
    method: 'get'
  })
}

// 获得C2C交易表（买家接单生成的交易记录）分页
export function getTradePage(params) {
  return request({
    url: '/c2c/trade/page',
    method: 'get',
    params
  })
}
// 导出C2C交易表（买家接单生成的交易记录） Excel
export function exportTradeExcel(params) {
  return request({
    url: '/c2c/trade/export-excel',
    method: 'get',
    params,
    responseType: 'blob'
  })
}