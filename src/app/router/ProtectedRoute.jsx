import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'

/**
 * ProtectedRoute — 路由守卫
 *
 * 检查是否存在有效登录态，未登录则重定向到 /login，
 * 并携带 redirect 参数，登录后可跳回原页面。
 *
 * 使用方式：
 *   <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
 */
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return (
      <Navigate
        to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
        replace
      />
    )
  }

  return children
}

export { ProtectedRoute }
