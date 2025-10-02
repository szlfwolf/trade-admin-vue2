import request from '@/utils/request'

// 创建C2C挂单表（买卖双方的挂单信息）
export function createOrder(data) {
  return request({
    url: '/c2c/order/create',
    method: 'post',
    data: data
  })
}

// 更新C2C挂单表（买卖双方的挂单信息）
export function updateOrder(data) {
  return request({
    url: '/c2c/order/update',
    method: 'put',
    data: data
  })
}

// 删除C2C挂单表（买卖双方的挂单信息）
export function deleteOrder(id) {
  return request({
    url: '/c2c/order/delete?id=' + id,
    method: 'delete'
  })
}

/** 批量删除C2C挂单表（买卖双方的挂单信息） */
export function deleteOrderList(ids) {
  return request({
    url: `/c2c/order/delete-list?ids=${ids.join(',')}`,
    method: 'delete'
  })
}

// 获得C2C挂单表（买卖双方的挂单信息）
export function getOrder(id) {
  return request({
    url: '/c2c/order/get?id=' + id,
    method: 'get'
  })
}

// 获得C2C挂单表（买卖双方的挂单信息）分页
export function getOrderPage(params) {
  return request({
    url: '/c2c/order/page',
    method: 'get',
    params
  })
}
// 导出C2C挂单表（买卖双方的挂单信息） Excel
export function exportOrderExcel(params) {
  return request({
    url: '/c2c/order/export-excel',
    method: 'get',
    params,
    responseType: 'blob'
  })
}