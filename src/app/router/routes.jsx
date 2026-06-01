import { lazy } from 'react'

/**
 * 路由集中定义
 * 所有页面使用 React.lazy 懒加载，配合 LazyLoad 组件使用
 * 路由结构遵循 RESTful 风格
 */

// 懒加载页面组件
const HomePage = lazy(() => import('@/pages/home').then((m) => ({ default: m.HomePage })))
const LoginPage = lazy(() => import('@/pages/auth').then((m) => ({ default: m.LoginPage })))
const RegisterPage = lazy(() => import('@/pages/auth').then((m) => ({ default: m.RegisterPage })))
const DashboardPage = lazy(() => import('@/pages/dashboard').then((m) => ({ default: m.DashboardPage })))
const GeneratePage = lazy(() => import('@/pages/generate').then((m) => ({ default: m.GeneratePage })))
const CanvasPage = lazy(() => import('@/pages/canvas').then((m) => ({ default: m.CanvasPage })))
const AssetsPage = lazy(() => import('@/pages/assets').then((m) => ({ default: m.AssetsPage })))
const VipPage = lazy(() => import('@/pages/vip').then((m) => ({ default: m.VipPage })))
const NotFoundPage = lazy(() => import('@/pages/not-found').then((m) => ({ default: m.NotFoundPage })))

/**
 * 路由配置数组
 * @type {import('react-router-dom').RouteObject[]}
 */
const routes = [
  {
    path: '/',
    element: HomePage,
  },
  {
    path: '/login',
    element: LoginPage,
  },
  {
    path: '/register',
    element: RegisterPage,
  },
  {
    path: '/dashboard',
    element: DashboardPage,
    // 路由守卫由 App.jsx 中的 ProtectedRoute 组件统一处理
  },
  {
    path: '/generate',
    element: GeneratePage,
  },
  {
    path: '/canvas',
    element: CanvasPage,
  },
  {
    path: '/assets',
    element: AssetsPage,
  },
  {
    path: '/vip',
    element: VipPage,
  },
  {
    path: '*',
    element: NotFoundPage,
  },
]

export { routes, HomePage, LoginPage, RegisterPage, DashboardPage, GeneratePage, CanvasPage, AssetsPage, VipPage, NotFoundPage }
