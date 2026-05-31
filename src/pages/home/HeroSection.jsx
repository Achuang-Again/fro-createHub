import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { MESSAGES } from '@/shared/constants/messages'
import { Button } from '@/components/ui/Button'
import { ParticleBackground } from './ParticleBackground'
import styles from './HeroSection.module.css'

/**
 * HeroSection — 首页首屏
 * 动态粒子背景 + 大标题 + CTA 按钮
 */
function HeroSection() {
  const navigate = useNavigate()

  const handleStartCreating = useCallback(() => {
    // TODO: 集成后端 API — 若未登录则引导至登录页
    navigate('/generate')
  }, [navigate])

  const handleLearnMore = useCallback(() => {
    // 平滑滚动到 Features 区域
    const featuresSection = document.getElementById('features')
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      {/* 动态粒子背景 */}
      <ParticleBackground />

      <div className={styles.content}>
        {/* 功能标签 */}
        <div className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          AI 驱动的视觉创作平台
        </div>

        {/* 主标题 */}
        <h1 id="hero-title" className={styles.title}>
          {MESSAGES.hero.title.split('重塑')[0]}
          <span className={styles.titleGradient}>重塑</span>
          {MESSAGES.hero.title.split('重塑')[1]}
        </h1>

        {/* 副标题 */}
        <p className={styles.subtitle}>
          {MESSAGES.hero.subtitle}
        </p>

        {/* CTA 按钮 */}
        <div className={styles.ctaGroup}>
          <Button variant="primary" size="lg" onClick={handleStartCreating}>
            {MESSAGES.hero.ctaPrimary}
          </Button>
          <Button variant="secondary" size="lg" onClick={handleLearnMore}>
            {MESSAGES.hero.ctaSecondary}
          </Button>
        </div>
      </div>

      {/* 滚动指示器 */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <span>向下探索</span>
        <div className={styles.scrollArrow} />
      </div>
    </section>
  )
}

export { HeroSection }
