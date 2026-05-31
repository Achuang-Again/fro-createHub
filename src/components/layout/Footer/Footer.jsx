import { Link } from 'react-router-dom'
import { MESSAGES } from '@/shared/constants/messages'
import styles from './Footer.module.css'

/**
 * Footer — 全局页脚
 * 包含品牌信息、导航链接、社交媒体图标和版权声明
 */
function Footer() {
  const currentYear = new Date().getFullYear()

  const footerColumns = [
    {
      title: MESSAGES.footer.product,
      links: [
        { label: MESSAGES.features.textToImage, to: '/generate' },
        { label: MESSAGES.features.textToVideo, to: '/generate' },
        { label: MESSAGES.features.infiniteCanvas, to: '/canvas' },
        { label: MESSAGES.features.aiAgent, to: '/#features' },
      ],
    },
    {
      title: MESSAGES.footer.company,
      links: [
        { label: MESSAGES.nav.about, to: '/#about' },
        { label: '博客', to: '/#' },
        { label: '加入我们', to: '/#' },
      ],
    },
    {
      title: MESSAGES.footer.legal,
      links: [
        { label: MESSAGES.footer.privacy, to: '/#' },
        { label: MESSAGES.footer.terms, to: '/#' },
      ],
    },
  ]

  // 社交媒体占位数据
  const socialLinks = [
    { label: 'GitHub', icon: 'GH' },
    { label: 'Twitter', icon: '𝕏' },
    { label: 'Discord', icon: 'DC' },
  ]

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* 上方链接网格 */}
        <div className={styles.grid}>
          {/* 品牌信息 */}
          <div className={styles.brand}>
            <span className={styles.brandName}>CreateHub</span>
            <p className={styles.brandDesc}>
              AI 驱动的视觉创作平台 — 从文字到图像，从图像到视频，释放你的无限创意。
            </p>
            <div className={styles.socialLinks}>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href="#"
                  className={styles.socialIcon}
                  aria-label={link.label}
                  // TODO: 替换为真实社交媒体链接
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 链接列 */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className={styles.columnTitle}>{column.title}</h4>
              <div className={styles.columnLinks}>
                {column.links.map((link) => (
                  <Link key={link.label} to={link.to} className={styles.columnLink}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 底部版权 */}
        <div className={styles.bottom}>
          <span className={styles.copyright}>
            © {currentYear} CreateHub. All rights reserved.
          </span>
          <div className={styles.legalLinks}>
            <Link to="/#" className={styles.legalLink}>
              {MESSAGES.footer.privacy}
            </Link>
            <Link to="/#" className={styles.legalLink}>
              {MESSAGES.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export { Footer }
