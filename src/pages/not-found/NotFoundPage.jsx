import { Link } from 'react-router-dom'
import styles from '../auth/AuthPage.module.css'

/**
 * NotFoundPage — 404 页面
 */
function NotFoundPage() {
  return (
    <div className={styles.placeholder}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.desc}>页面未找到</p>
      <Link to="/" className={styles.backLink}>
        ← 返回首页
      </Link>
    </div>
  )
}

export { NotFoundPage }
