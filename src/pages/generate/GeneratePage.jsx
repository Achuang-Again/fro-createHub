import { Link } from 'react-router-dom'
import styles from '../auth/AuthPage.module.css'

/**
 * GeneratePage — 文生图/文生视频创作页占位
 */
function GeneratePage() {
  return (
    <div className={styles.placeholder}>
      <h1 className={styles.title}>AI 创作</h1>
      <p className={styles.desc}>
        {/* TODO: 集成后端 API — POST /api/v1/images/generate 或 /api/v1/videos/generate */}
        文生图/文生视频功能正在开发中，敬请期待...
      </p>
      <Link to="/" className={styles.backLink}>
        ← 返回首页
      </Link>
    </div>
  )
}

export { GeneratePage }
