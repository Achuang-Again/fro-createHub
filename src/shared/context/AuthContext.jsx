import { createContext, useContext, useState, useCallback, useMemo } from 'react'
import { authService } from '@/services/authService'
import { profileService } from '@/services/profileService'
import { tokenStorage } from '@/shared/services/storage/token'

/**
 * AuthContext — 全局用户认证状态管理
 *
 * 提供 user、isAuthenticated、login、logout、updateUser 等方法。
 * 登录成功后将 token 存入 sessionStorage，用户基本信息存入 context，
 * 避免各页面重复请求。
 *
 * 使用方式：在组件中调用 useAuth() 获取认证状态和方法。
 */

const AuthContext = createContext(null)

/**
 * AuthProvider — 认证状态 Provider
 * 包裹在应用根组件外层，为所有子组件提供认证状态
 */
function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthReady, setIsAuthReady] = useState(true)

  const isAuthenticated = useMemo(() => {
    return !!tokenStorage.get() && !!user
  }, [user])

  /**
   * 登录
   * @param {{ principal: string, password: string, deviceId?: string }} credentials
   */
  const login = useCallback(async (credentials) => {
    const response = await authService.login(credentials)
    // code === 0 表示成功
    if (response.code !== 0) {
      throw new Error(response.message || '登录失败')
    }
    const { userId, accessToken, refreshToken } = response.data
    // 存储 Token
    tokenStorage.set({ accessToken, refreshToken, userId })
    // 获取用户资料写入 context
    try {
      const profileRes = await profileService.getProfile()
      if (profileRes.code === 0) {
        setUser(profileRes.data)
      }
    } catch {
      // 获取资料失败时不阻塞登录流程，仅设置 userId
      setUser({ userId, nickname: '', avatarUrl: '' })
    }
    return response.data
  }, [])

  /**
   * 注册（用户名密码）
   * @param {{ username: string, password: string }} body
   */
  const registerByUsername = useCallback(async (body) => {
    const response = await authService.registerByUsername(body)
    if (response.code !== 0) {
      throw new Error(response.message || '注册失败')
    }
    const { userId, accessToken, refreshToken } = response.data
    tokenStorage.set({ accessToken, refreshToken, userId })
    // 新注册用户设置基础信息
    setUser({ userId, nickname: body.username, avatarUrl: '' })
    return response.data
  }, [])

  /**
   * 退出登录
   * 调用后端退出接口，清除本地 Token 和用户状态
   */
  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } catch {
      // 即使后端调用失败也清除本地状态
    }
    tokenStorage.clear()
    setUser(null)
  }, [])

  /**
   * 更新用户信息（本地 context 更新，不调用后端）
   * @param {Object} updatedUser - 更新的用户字段
   */
  const updateUser = useCallback((updatedUser) => {
    setUser((prev) => ({ ...prev, ...updatedUser }))
  }, [])

  /**
   * 从 token 恢复用户信息（应用初始化时调用）
   */
  const restoreSession = useCallback(async () => {
    const token = tokenStorage.get()
    if (!token) {
      setIsAuthReady(true)
      return
    }
    try {
      const profileRes = await profileService.getProfile()
      if (profileRes.code === 0) {
        setUser(profileRes.data)
      }
    } catch {
      // Token 过期或无效，清除状态
      tokenStorage.clear()
    }
    setIsAuthReady(true)
  }, [])

  const contextValue = useMemo(() => ({
    user,
    isAuthenticated,
    isAuthReady,
    login,
    registerByUsername,
    logout,
    updateUser,
    restoreSession,
  }), [user, isAuthenticated, isAuthReady, login, registerByUsername, logout, updateUser, restoreSession])

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

/**
 * useAuth — 获取认证状态的 Hook
 * @returns {{
 *   user: Object | null,
 *   isAuthenticated: boolean,
 *   isAuthReady: boolean,
 *   login: Function,
 *   registerByUsername: Function,
 *   logout: Function,
 *   updateUser: Function,
 *   restoreSession: Function,
 * }}
 */
function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth 必须在 AuthProvider 内部使用')
  }
  return context
}

export { AuthProvider, useAuth }
