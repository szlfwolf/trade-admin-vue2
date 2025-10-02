import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** C2C交易表（买家接单生成的交易记录）信息 */
export interface Trade {
          id: number; // 主键ID
          orderId?: number; // 关联的挂单ID
          takerId?: number; // 接单用户ID（买家/卖家）
          amount?: number; // 交易金额（USDT数量）
          status?: number; // 交易状态：0=进行中，1=买家已付款，2=已放币，3=取消
          payExpireTime: string | Dayjs; // 买家付款超时时间（未付款则交易失败）
          releaseExpireTime: string | Dayjs; // 卖家放币超时时间（未放币则系统自动放币）
  }

// C2C交易表（买家接单生成的交易记录） API
export const TradeApi = {
  // 查询C2C交易表（买家接单生成的交易记录）分页
  getTradePage: async (params: any) => {
    return await request.get({ url: `/c2c/trade/page`, params })
  },

  // 查询C2C交易表（买家接单生成的交易记录）详情
  getTrade: async (id: number) => {
    return await request.get({ url: `/c2c/trade/get?id=` + id })
  },

  // 新增C2C交易表（买家接单生成的交易记录）
  createTrade: async (data: Trade) => {
    return await request.post({ url: `/c2c/trade/create`, data })
  },

  // 修改C2C交易表（买家接单生成的交易记录）
  updateTrade: async (data: Trade) => {
    return await request.put({ url: `/c2c/trade/update`, data })
  },

  // 删除C2C交易表（买家接单生成的交易记录）
  deleteTrade: async (id: number) => {
    return await request.delete({ url: `/c2c/trade/delete?id=` + id })
  },

  /** 批量删除C2C交易表（买家接单生成的交易记录） */
  deleteTradeList: async (ids: number[]) => {
    return await request.delete({ url: `/c2c/trade/delete-list?ids=${ids.join(',')}` })
  },

  // 导出C2C交易表（买家接单生成的交易记录） Excel
  exportTrade: async (params) => {
    return await request.download({ url: `/c2c/trade/export-excel`, params })
  },
}