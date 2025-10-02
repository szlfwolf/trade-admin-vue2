import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** C2C用户钱包账户信息 */
export interface WalletAccount {
          id: number; // 主键ID
          userId?: number; // 用户ID
          balance?: number; // 可用余额
          frozenBalance?: number; // 冻结余额
          totalRecharge?: number; // 累计充值
          totalWithdraw?: number; // 累计提现
  }

// C2C用户钱包账户 API
export const WalletAccountApi = {
  // 查询C2C用户钱包账户分页
  getWalletAccountPage: async (params: any) => {
    return await request.get({ url: `/c2c/wallet-account/page`, params })
  },

  // 查询C2C用户钱包账户详情
  getWalletAccount: async (id: number) => {
    return await request.get({ url: `/c2c/wallet-account/get?id=` + id })
  },

  // 新增C2C用户钱包账户
  createWalletAccount: async (data: WalletAccount) => {
    return await request.post({ url: `/c2c/wallet-account/create`, data })
  },

  // 修改C2C用户钱包账户
  updateWalletAccount: async (data: WalletAccount) => {
    return await request.put({ url: `/c2c/wallet-account/update`, data })
  },

  // 删除C2C用户钱包账户
  deleteWalletAccount: async (id: number) => {
    return await request.delete({ url: `/c2c/wallet-account/delete?id=` + id })
  },

  /** 批量删除C2C用户钱包账户 */
  deleteWalletAccountList: async (ids: number[]) => {
    return await request.delete({ url: `/c2c/wallet-account/delete-list?ids=${ids.join(',')}` })
  },

  // 导出C2C用户钱包账户 Excel
  exportWalletAccount: async (params) => {
    return await request.download({ url: `/c2c/wallet-account/export-excel`, params })
  },
}