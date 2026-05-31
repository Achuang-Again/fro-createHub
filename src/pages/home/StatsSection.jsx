import { useState, useEffect, useRef } from 'react'
import { MESSAGES } from '@/shared/constants/messages'
import { APP_CONFIG } from '@/shared/constants/config'
import homeStyles from './HomePage.module.css'
import styles from './StatsSection.module.css'

/**
 * StatsSection — 社交证明数据展示
 * 使用 IntersectionObserver 触发数字递增动画
 * 所有数据均为静态模拟
 */

/** 静态统计数据 */
const STATS_DATA = [
  { target: APP_CONFIG.mockCreatorCount, suffix: '+', label: '创作者已加入' },
  { target: 500000, suffix: '+', label: '作品已生成' },
  { target: 50, suffix: '+', label: 'AI 模型' },
  { target: 99.9, suffix: '%', label: '服务可用率', isDecimal: true },
]

/**
 * AnimatedCounter — 数字递增动画组件
 * 当元素进入视口时从 0 递增到目标值
 */
function AnimatedCounter({ target, suffix, label, isDecimal }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true

            // 动画时长 2000ms，分 60 步渐进
            const duration = 2000
            const steps = 60
            const increment = target / steps
            let current = 0

            const timer = setInterval(() => {
              current += increment
              if (current >= target) {
                setCount(target)
                clearInterval(timer)
              } else {
                setCount(Math.floor(current))
              }
            }, duration / steps)

            observer.unobserve(element)
          }
        })
      },
      { threshold: 0.3 }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [target])

  const displayValue = isDecimal ? count.toFixed(1) : count.toLocaleString()

  return (
    <div ref={ref} className={styles.statItem}>
      <div className={styles.statNumber}>
        {displayValue}{suffix}
      </div>
      <div className={styles.statLabel}>
        {label}
      </div>
    </div>
  )
}

function StatsSection() {
  const sectionRef = useRef(null)

  return (
    <section id="about" className={styles.stats} ref={sectionRef}>
      <div className={homeStyles.inner}>
        <div className={homeStyles.header}>
          <h2 className={homeStyles.title}>
            {MESSAGES.stats.title.replace('{count}', APP_CONFIG.mockCreatorCount.toLocaleString())}
          </h2>
          <p className={homeStyles.subtitle}>{MESSAGES.stats.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {STATS_DATA.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
              isDecimal={stat.isDecimal}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export { StatsSection }