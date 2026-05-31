import { Link } from 'react-router-dom'
import styles from '../auth/AuthPage.module.css'

/**
 * DashboardPage — 控制台页占位
 * 需要登录态，后续集成鉴权逻辑
 */
function DashboardPage() {
  return (
    <div className={styles.placeholder}>
      <h1 className={styles.title}>控制台</h1>
      <p className={styles.desc}>
        {/* TODO: 集成后端 API — 获取用户信息和仪表盘数据 */}
        {/* TODO: 鉴权守卫 — 未登录时重定向至 /login */}
        控制台正在开发中，敬请期待...
      </p>
      <Link to="/" className={styles.backLink}>
        ← 返回首页
      </Link>
    </div>
  )
}

export { DashboardPage }
