/**
 * ProfileService — 用户信息模块 API 封装
 *
 * 路径前缀: /api/v1/um/profile
 * 包含：获取当前用户资料、更新用户资料
 *
 * 所有接口响应遵循统一 ApiResponse<T> 结构。
 */

import { httpClient } from '@/shared/services/http/client'
import { API_ENDPOINTS } from '@/shared/constants/endpoints'

const profileService = {
  /**
   * 获取当前用户资料
   * GET /api/v1/um/profile/me
   *
   * @returns {Promise<import('@/shared/types/api').ApiResponse<import('@/shared/types/api').ProfileResponse>>}
   */
  getProfile() {
    return httpClient
      .get(API_ENDPOINTS.PROFILE_ME)
      .then((res) => res.data)
  },

  /**
   * 更新用户资料（部分字段更新）
   * PUT /api/v1/um/profile/me
   *
   * @param {{
   *   nickname?: string,
   *   avatarUrl?: string,
   *   gender?: number,
   *   birthday?: string,
   *   extPatch?: Record<string, unknown>
   * }} body - 只传需要修改的字段
   * @returns {Promise<import('@/shared/types/api').ApiResponse<import('@/shared/types/api').ProfileResponse>>}
   */
  updateProfile(body) {
    return httpClient
      .put(API_ENDPOINTS.PROFILE_ME, body)
      .then((res) => res.data)
  },
}

export { profileService }
