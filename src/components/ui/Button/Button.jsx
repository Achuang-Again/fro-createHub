import { forwardRef } from 'react'
import styles from './Button.module.css'

/**
 * Button — 通用按钮组件
 *
 * @param {'primary'|'secondary'|'ghost'|'gradientOutline'} variant - 按钮样式变体
 * @param {'sm'|'md'|'lg'} size - 按钮尺寸
 * @param {boolean} fullWidth - 是否撑满容器宽度
 * @param {boolean} loading - 加载状态，禁用按钮并显示加载中
 * @param {React.ReactNode} children - 按钮内容
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    className = '',
    children,
    ...rest
  },
  ref
) {
  const classNames = [
    styles.button,
    styles[variant],
    size !== 'md' ? styles[size] : '',
    fullWidth ? styles.fullWidth : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      ref={ref}
      className={classNames}
      disabled={loading || rest.disabled}
      {...rest}
    >
      {loading ? <span>{/* TODO: 替换为 Spinner 组件 */}加载中...</span> : children}
    </button>
  )
})

export { Button }
