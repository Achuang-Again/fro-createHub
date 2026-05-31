import { useEffect } from 'react'

/**
 * useScrollReveal — 基于 IntersectionObserver 的滚动渐现 Hook
 * 当目标元素进入视口时触发回调，用于驱动 framer-motion 动画或自定义动画
 *
 * @param {Object} options
 * @param {Function} options.onEnter - 元素进入视口时的回调
 * @param {string} options.selector - 目标元素的 CSS 选择器
 * @param {number} options.threshold - 触发阈值 (0-1)
 */
export function useScrollReveal({ onEnter, selector, threshold = 0.15 }) {
  useEffect(() => {
    const elements = document.querySelectorAll(selector)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onEnter?.(entry.target)
            // 进入后取消观察，避免重复触发
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold }
    )

    elements.forEach((el) => observer.observe(el))

    return () => {
      elements.forEach((el) => observer.unobserve(el))
    }
    // 仅在挂载时执行一次
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
