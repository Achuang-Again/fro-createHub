import { createContext, useContext, useState, useCallback, useMemo, useRef, useEffect } from 'react'
import styles from './Toast.module.css'

/**
 * ToastContext — 全局消息提示管理
 *
 * 提供 show(message, type) 方法，用于成功/错误/警告等反馈。
 * 自动在 3 秒后消失，支持手动关闭。
 *
 * 使用方式：
 *   const toast = useToast()
 *   toast.show('操作成功', 'success')
 *   toast.show('网络错误', 'error')
 */

const ToastContext = createContext(null)

/** Toast 自动消失时间（毫秒） */
const TOAST_DURATION = 3000

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timersRef = useRef({})

  /**
   * 显示一条 Toast 消息
   * @param {string} message - 消息内容
   * @param {'success' | 'error' | 'warning' | 'info'} type - 消息类型
   */
  const show = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, message, type }])

    // 自动消失
    timersRef.current[id] = setTimeout(() => {
      dismiss(id)
    }, TOAST_DURATION)
  }, [])

  /** 手动关闭一条 Toast */
  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id])
      delete timersRef.current[id]
    }
  }, [])

  // 清理定时器
  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach(clearTimeout)
    }
  }, [])

  const contextValue = useMemo(() => ({ show, dismiss }), [show, dismiss])

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      {/* Toast 容器 */}
      <div className={styles.container} role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`${styles.toast} ${styles[toast.type] || styles.info}`}
            onClick={() => dismiss(toast.id)}
          >
            <span className={styles.icon}>
              {toast.type === 'success' && '✓'}
              {toast.type === 'error' && '✗'}
              {toast.type === 'warning' && '!'}
              {toast.type === 'info' && 'ℹ'}
            </span>
            <span className={styles.message}>{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

/**
 * useToast — 获取 Toast 方法的 Hook
 * @returns {{ show: (message: string, type?: string) => void, dismiss: (id: number) => void }}
 */
function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast 必须在 ToastProvider 内部使用')
  }
  return context
}

export { ToastProvider, useToast }
