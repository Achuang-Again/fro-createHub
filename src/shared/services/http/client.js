import axios from 'axios'
import { tokenStorage } from '@/shared/services/storage/token'

/**
 * HTTP 客户端 — axios 实例与拦截器
 *
 * 统一的 HTTP 请求封装，所有 API 调用必须通过此实例。
 * - 请求拦截器：自动注入 JWT Token
 * - 响应拦截器：统一错误处理、401 跳转登录
 *
 * 【安全说明】当前 Token 存储在 sessionStorage 中。
 * 生产环境建议升级为 httpOnly cookie，由后端通过 Set-Cookie 管理，
 * 前端无需手动存取 Token，可消除 XSS 窃取风险。
 * 升级方向：后端设置 httpOnly + Secure + SameSite=Strict cookie，
 * 前端 axios 配置 withCredentials: true 即可。
 */

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 30_000,
  headers: { 'Content-Type': 'application/json' },
})

/**
 * 请求拦截器：注入 Authorization Bearer Token
 */
httpClient.interceptors.request.use((config) => {
  const token = tokenStorage.get()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

/**
 * 响应拦截器：统一错误处理
 * - 401 未登录 → 清除 Token 并跳转登录页
 * - 其他错误 → 统一格式化传递给调用方处理
 */
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      tokenStorage.clear()
      // 避免在登录页重复跳转
      if (window.location.pathname !== '/login') {
        window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`
      }
    }
    return Promise.reject(error)
  }
)

export { httpClient }
