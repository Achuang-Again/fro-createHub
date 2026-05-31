import { Link } from 'react-router-dom'
import styles from '../auth/AuthPage.module.css'

/**
 * VipPage — VIP 订阅页占位
 */
function VipPage() {
  return (
    <div className={styles.placeholder}>
      <h1 className={styles.title}>VIP 订阅</h1>
      <p className={styles.desc}>
        {/* TODO: 集成后端 API — GET /api/v1/vip/plans, POST /api/v1/vip/subscribe */}
        VIP 订阅功能正在开发中，敬请期待...
      </p>
      <Link to="/" className={styles.backLink}>
        ← 返回首页
      </Link>
    </div>
  )
}

export { VipPage }
