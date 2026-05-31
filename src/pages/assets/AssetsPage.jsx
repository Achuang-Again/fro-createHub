import { Link } from 'react-router-dom'
import styles from '../auth/AuthPage.module.css'

/**
 * AssetsPage — 资产管理页占位
 */
function AssetsPage() {
  return (
    <div className={styles.placeholder}>
      <h1 className={styles.title}>资产管理</h1>
      <p className={styles.desc}>
        {/* TODO: 集成后端 API — GET /api/v1/assets */}
        资产管理功能正在开发中，敬请期待...
      </p>
      <Link to="/" className={styles.backLink}>
        ← 返回首页
      </Link>
    </div>
  )
}

export { AssetsPage }
