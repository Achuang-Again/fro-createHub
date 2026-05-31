import { Link } from 'react-router-dom'
import styles from '../auth/AuthPage.module.css'

/**
 * CanvasPage — 无限画布页占位
 */
function CanvasPage() {
  return (
    <div className={styles.placeholder}>
      <h1 className={styles.title}>无限画布</h1>
      <p className={styles.desc}>
        {/* TODO: 集成后端 API — 画布保存/加载 */}
        无限画布功能正在开发中，敬请期待...
      </p>
      <Link to="/" className={styles.backLink}>
        ← 返回首页
      </Link>
    </div>
  )
}

export { CanvasPage }
