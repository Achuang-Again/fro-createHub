/**
 * Token 安全存取封装
 *
 * 【安全说明】当前使用 sessionStorage 存储 Token，
 * 较 localStorage 更安全（关闭标签页后自动清除），
 * 但仍存在 XSS 窃取风险（恶意脚本可读取 sessionStorage）。
 *
 * 生产环境建议升级方案：
 * 1. 后端使用 httpOnly + Secure + SameSite=Strict Cookie
 * 2. 前端移除 Token 手动管理，axios 配置 withCredentials: true
 * 3. 配合 CSRF Token 双重验证
 *
 * 当前实现：sessionStorage 存取，提供 get/set/clear 三个基本方法。
 */

const TOKEN_KEY = 'auth_access_token'
const REFRESH_TOKEN_KEY = 'auth_refresh_token'
const USER_ID_KEY = 'auth_user_id'

const tokenStorage = {
  /**
   * 获取 accessToken
   * @returns {string | null}
   */
  get() {
    try {
      return sessionStorage.getItem(TOKEN_KEY)
    } catch {
      return null
    }
  },

  /**
   * 设置 Token 信息
   * @param {{ accessToken: string, refreshToken?: string, userId?: number }} tokenData
   */
  set(tokenData) {
    try {
      sessionStorage.setItem(TOKEN_KEY, tokenData.accessToken)
      if (tokenData.refreshToken) {
        sessionStorage.setItem(REFRESH_TOKEN_KEY, tokenData.refreshToken)
      }
      if (tokenData.userId != null) {
        sessionStorage.setItem(USER_ID_KEY, String(tokenData.userId))
      }
    } catch {
      // sessionStorage 不可用时静默失败
      console.warn('[TokenStorage] sessionStorage 不可用，Token 存储失败')
    }
  },

  /**
   * 获取 refreshToken
   * @returns {string | null}
   */
  getRefreshToken() {
    try {
      return sessionStorage.getItem(REFRESH_TOKEN_KEY)
    } catch {
      return null
    }
  },

  /**
   * 获取用户 ID
   * @returns {number | null}
   */
  getUserId() {
    try {
      const id = sessionStorage.getItem(USER_ID_KEY)
      return id ? Number(id) : null
    } catch {
      return null
    }
  },

  /**
   * 清除所有 Token 数据
   */
  clear() {
    try {
      sessionStorage.removeItem(TOKEN_KEY)
      sessionStorage.removeItem(REFRESH_TOKEN_KEY)
      sessionStorage.removeItem(USER_ID_KEY)
    } catch {
      // 静默失败
    }
  },
}

export { tokenStorage }
