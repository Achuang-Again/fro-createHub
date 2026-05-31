import { Link } from 'react-router-dom'
import styles from './AuthPage.module.css'

/**
 * LoginPage — 登录页占位
 * 后续集成后端 API 实现完整登录流程
 */
function LoginPage() {
  return (
    <div className={styles.placeholder}>
      <h1 className={styles.title}>登录</h1>
      <p className={styles.desc}>
        {/* TODO: 集成后端 API — POST /api/v1/auth/login */}
        登录功能正在开发中，敬请期待...
      </p>
      <Link to="/" className={styles.backLink}>
        ← 返回首页
      </Link>
    </div>
  )
}

export { LoginPage }
