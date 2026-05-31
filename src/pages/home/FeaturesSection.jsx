import { MESSAGES } from '@/shared/constants/messages'
import homeStyles from './HomePage.module.css'
import styles from './FeaturesSection.module.css'

/**
 * FeaturesSection — 核心功能展示
 * 6 个功能卡片，覆盖文生图、文生视频、AI Agent、无限画布、资产管理、VIP 特权
 */
function FeaturesSection() {
  const features = [
    {
      icon: '🖼️',
      title: MESSAGES.features.textToImage,
      description: MESSAGES.features.textToImageDesc,
    },
    {
      icon: '🎬',
      title: MESSAGES.features.textToVideo,
      description: MESSAGES.features.textToVideoDesc,
    },
    {
      icon: '🤖',
      title: MESSAGES.features.aiAgent,
      description: MESSAGES.features.aiAgentDesc,
    },
    {
      icon: '🎨',
      title: MESSAGES.features.infiniteCanvas,
      description: MESSAGES.features.infiniteCanvasDesc,
    },
    {
      icon: '📦',
      title: MESSAGES.features.assetManagement,
      description: MESSAGES.features.assetManagementDesc,
    },
    {
      icon: '👑',
      title: MESSAGES.features.vipPrivilege,
      description: MESSAGES.features.vipPrivilegeDesc,
    },
  ]

  return (
    <section id="features" className={styles.features}>
      <div className={homeStyles.inner}>
        {/* 标题区 */}
        <div className={homeStyles.header}>
          <h2 className={homeStyles.title}>
            <span className={homeStyles.titleGradient}>{MESSAGES.features.title}</span>
          </h2>
          <p className={homeStyles.subtitle}>{MESSAGES.features.subtitle}</p>
        </div>

        {/* 功能卡片网格 */}
        <div className={styles.grid}>
          {features.map((feature) => (
            <article key={feature.title} className={styles.card}>
              <div className={styles.iconWrapper} aria-hidden="true">
                {feature.icon}
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export { FeaturesSection }
