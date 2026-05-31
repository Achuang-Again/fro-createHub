import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { LazyLoad } from '@/app/router/LazyLoad'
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
 * 包裹 BrowserRouter，渲染 Navbar + 路由内容 + Footer
 * 首页不显示 Footer（Hero 区占满首屏），其他页面正常显示
 */
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <LazyLoad>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/generate" element={<GeneratePage />} />
          <Route path="/canvas" element={<CanvasPage />} />
          <Route path="/assets" element={<AssetsPage />} />
          <Route path="/vip" element={<VipPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </LazyLoad>
      <Footer />
    </BrowserRouter>
  )
}

export default App
