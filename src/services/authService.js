/**
 * AuthService — 账号认证模块 API 封装
 *
 * 路径前缀: /api/v1/um/auth
 * 包含：注册（用户名/手机号）、短信验证码、登录、刷新Token、退出、注销
 *
 * 所有接口响应遵循统一 ApiResponse<T> 结构：
 *   { code: number, message: string, data: T | null, traceId: string, timestamp: string }
 */

import { httpClient } from '@/shared/services/http/client'
import { API_ENDPOINTS } from '@/shared/constants/endpoints'

const authService = {
  /**
   * 用户名密码注册
   * POST /api/v1/um/auth/register/username
   *
   * @param {{ username: string, password: string }} body
   * @returns {Promise<import('@/shared/types/api').ApiResponse<import('@/shared/types/api').TokenResponse>>}
   */
  registerByUsername(body) {
    return httpClient
      .post(API_ENDPOINTS.AUTH_REGISTER_USERNAME, body)
      .then((res) => res.data)
  },

  /**
   * 手机号验证码注册
   * POST /api/v1/um/auth/register/phone
   *
   * @param {{ phone: string, smsCode: string, password: string }} body
   * @returns {Promise<import('@/shared/types/api').ApiResponse<import('@/shared/types/api').TokenResponse>>}
   */
  registerByPhone(body) {
    return httpClient
      .post(API_ENDPOINTS.AUTH_REGISTER_PHONE, body)
      .then((res) => res.data)
  },

  /**
   * 发送短信验证码
   * POST /api/v1/um/auth/sms/send
   *
   * @param {{ phone: string }} body
   * @returns {Promise<import('@/shared/types/api').ApiResponse<null>>}
   */
  sendSmsCode(body) {
    return httpClient
      .post(API_ENDPOINTS.AUTH_SMS_SEND, body)
      .then((res) => res.data)
  },

  /**
   * 登录
   * POST /api/v1/um/auth/login
   *
   * @param {{ principal: string, password: string, deviceId?: string }} body
   * @returns {Promise<import('@/shared/types/api').ApiResponse<import('@/shared/types/api').TokenResponse>>}
   */
  login(body) {
    return httpClient
      .post(API_ENDPOINTS.AUTH_LOGIN, body)
      .then((res) => res.data)
  },

  /**
   * 刷新 Token（令牌轮转）
   * POST /api/v1/um/auth/refresh
   *
   * @param {{ userId: number, refreshToken: string, deviceId?: string }} body
   * @returns {Promise<import('@/shared/types/api').ApiResponse<import('@/shared/types/api').TokenResponse>>}
   */
  refreshToken(body) {
    return httpClient
      .post(API_ENDPOINTS.AUTH_REFRESH, body)
      .then((res) => res.data)
  },

  /**
   * 退出登录
   * POST /api/v1/um/auth/logout
   *
   * @returns {Promise<import('@/shared/types/api').ApiResponse<null>>}
   */
  logout() {
    return httpClient
      .post(API_ENDPOINTS.AUTH_LOGOUT)
      .then((res) => res.data)
  },

  /**
   * 踢掉所有端会话
   * POST /api/v1/um/auth/kick-all
   *
   * @returns {Promise<import('@/shared/types/api').ApiResponse<null>>}
   */
  kickAll() {
    return httpClient
      .post(API_ENDPOINTS.AUTH_KICK_ALL)
      .then((res) => res.data)
  },

  /**
   * 注销账号（软删除，不可恢复）
   * POST /api/v1/um/auth/deactivate
   *
   * @returns {Promise<import('@/shared/types/api').ApiResponse<null>>}
   */
  deactivate() {
    return httpClient
      .post(API_ENDPOINTS.AUTH_DEACTIVATE)
      .then((res) => res.data)
  },
}

export { authService }
