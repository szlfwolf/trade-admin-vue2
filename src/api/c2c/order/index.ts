import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** C2C挂单表（买卖双方的挂单信息）信息 */
export interface Order {
          id: number; // 主键ID
          userId?: number; // 挂单用户ID
          type?: number; // 挂单类型：1=BUY买入，2=SELL卖出
          totalAmount?: number; // 挂单总额（USDT数量）
          remainingAmount?: number; // 剩余可成交额（USDT数量）
          price?: number; // 单价（CNY/USDT）
          status?: number; // 订单状态：0=待接单，1=部分成交，2=完成，3=取消
          expireTime: string | Dayjs; // 订单过期时间（超过此时间未成交则自动取消）
  }

// C2C挂单表（买卖双方的挂单信息） API
export const OrderApi = {
  // 查询C2C挂单表（买卖双方的挂单信息）分页
  getOrderPage: async (params: any) => {
    return await request.get({ url: `/c2c/order/page`, params })
  },

  // 查询C2C挂单表（买卖双方的挂单信息）详情
  getOrder: async (id: number) => {
    return await request.get({ url: `/c2c/order/get?id=` + id })
  },

  // 新增C2C挂单表（买卖双方的挂单信息）
  createOrder: async (data: Order) => {
    return await request.post({ url: `/c2c/order/create`, data })
  },

  // 修改C2C挂单表（买卖双方的挂单信息）
  updateOrder: async (data: Order) => {
    return await request.put({ url: `/c2c/order/update`, data })
  },

  // 删除C2C挂单表（买卖双方的挂单信息）
  deleteOrder: async (id: number) => {
    return await request.delete({ url: `/c2c/order/delete?id=` + id })
  },

  /** 批量删除C2C挂单表（买卖双方的挂单信息） */
  deleteOrderList: async (ids: number[]) => {
    return await request.delete({ url: `/c2c/order/delete-list?ids=${ids.join(',')}` })
  },

  // 导出C2C挂单表（买卖双方的挂单信息） Excel
  exportOrder: async (params) => {
    return await request.download({ url: `/c2c/order/export-excel`, params })
  },
}