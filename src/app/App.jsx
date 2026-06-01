import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '@/shared/context/AuthContext'
import { ToastProvider } from '@/components/ui/Toast'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { LazyLoad } from '@/app/router/LazyLoad'
import { ProtectedRoute } from '@/app/router/ProtectedRoute'
import {
  HomePage,
  LoginPage,
  RegisterPage,
  DashboardPage,
  GeneratePage,
  CanvasPage,
  AssetsPage,
  VipPage,
  NotFoundPage,
} from '@/app/router/routes'

/**
 * App — 应用根组件
 *
 * 包裹全局 Provider（AuthProvider, ToastProvider）、
 * 渲染 Navbar + 路由内容 + Footer。
 * Dashboard 路由受 ProtectedRoute 保护。
 */
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Navbar />
          <LazyLoad>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route path="/generate" element={<GeneratePage />} />
              <Route path="/canvas" element={<CanvasPage />} />
              <Route path="/assets" element={<AssetsPage />} />
              <Route path="/vip" element={<VipPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </LazyLoad>
          <Footer />
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
