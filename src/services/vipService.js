/**
 * VipService — VIP 会员模块 API 封装
 *
 * 路径前缀: /api/v1/um/vip
 * 包含：查询 VIP 状态、开通、续费、升级
 *
 * 开通/续费/升级接口均支持幂等调用（通过 idempotencyKey 保证）。
 * 幂等键可同时通过请求头 Idempotency-Key 或请求体 idempotencyKey 传递，
 * 请求体优先级更高。
 *
 * 所有接口响应遵循统一 ApiResponse<T> 结构。
 */

import { httpClient } from '@/shared/services/http/client'
import { API_ENDPOINTS } from '@/shared/constants/endpoints'

const vipService = {
  /**
   * 查询当前 VIP 状态
   * GET /api/v1/um/vip/me
   *
   * @returns {Promise<import('@/shared/types/api').ApiResponse<import('@/shared/types/api').VipStatusResponse>>}
   */
  getVipStatus() {
    return httpClient
      .get(API_ENDPOINTS.VIP_ME)
      .then((res) => res.data)
  },

  /**
   * 开通 VIP（首次购买）
   * POST /api/v1/um/vip/subscribe
   *
   * @param {{
   *   levelCode: string,
   *   durationDays: number,
   *   orderNo: string,
   *   paidAmount: number,
   *   idempotencyKey?: string
   * }} body
   * @returns {Promise<import('@/shared/types/api').ApiResponse<import('@/shared/types/api').VipStatusResponse>>}
   */
  subscribe(body) {
    const config = {}
    if (body.idempotencyKey) {
      config.headers = { 'Idempotency-Key': body.idempotencyKey }
    }
    return httpClient
      .post(API_ENDPOINTS.VIP_SUBSCRIBE, body, config)
      .then((res) => res.data)
  },

  /**
   * 续费 VIP（延长有效期）
   * POST /api/v1/um/vip/renew
   *
   * @param {{
   *   levelCode: string,
   *   durationDays: number,
   *   orderNo: string,
   *   paidAmount: number,
   *   idempotencyKey?: string
   * }} body
   * @returns {Promise<import('@/shared/types/api').ApiResponse<import('@/shared/types/api').VipStatusResponse>>}
   */
  renew(body) {
    const config = {}
    if (body.idempotencyKey) {
      config.headers = { 'Idempotency-Key': body.idempotencyKey }
    }
    return httpClient
      .post(API_ENDPOINTS.VIP_RENEW, body, config)
      .then((res) => res.data)
  },

  /**
   * 升级 VIP（升到更高级别）
   * POST /api/v1/um/vip/upgrade
   *
   * @param {{
   *   newLevelCode: string,
   *   purchasedDays: number,
   *   orderNo: string,
   *   paidAmount: number,
   *   idempotencyKey?: string
   * }} body
   * @returns {Promise<import('@/shared/types/api').ApiResponse<import('@/shared/types/api').VipStatusResponse>>}
   */
  upgrade(body) {
    const config = {}
    if (body.idempotencyKey) {
      config.headers = { 'Idempotency-Key': body.idempotencyKey }
    }
    return httpClient
      .post(API_ENDPOINTS.VIP_UPGRADE, body, config)
      .then((res) => res.data)
  },
}

export { vipService }
