import { Suspense } from 'react'

/**
 * LazyLoad — 路由级懒加载包装器
 * 使用 React.lazy + Suspense 按需加载非首屏组件
 */
function LazyLoad({ children }) {
  return (
    <Suspense
      fallback={
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          color: 'var(--color-text-secondary)',
          fontSize: 'var(--font-size-sm)',
        }}>
          加载中...
        </div>
      }
    >
      {children}
    </Suspense>
  )
}

export { LazyLoad }
