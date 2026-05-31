import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { MESSAGES } from '@/shared/constants/messages'
import { Button } from '@/components/ui/Button'
import homeStyles from './HomePage.module.css'
import styles from './VipSection.module.css'

/**
 * VipSection — VIP 等级对比表
 * 3 个等级（免费版、专业版、旗舰版），推荐专业版
 * 所有价格和权益均为静态模拟数据
 */
function VipSection() {
  const navigate = useNavigate()

  const handleSubscribe = useCallback(
    (plan) => {
      // TODO: 集成后端 API — 调用 VIP 订阅接口
      // POST /api/v1/vip/subscribe { plan }
      // 若未登录则引导至 /login
      navigate('/vip')
    },
    [navigate]
  )

  // 静态模拟 VIP 计划数据
  const plans = [
    {
      id: 'free',
      name: MESSAGES.vip.free,
      description: '适合初学者体验',
      price: '0',
      isRecommended: false,
      features: [
        { text: `${MESSAGES.vip.features_label.dailyGenerations}: 10 次`, included: true },
        { text: `${MESSAGES.vip.features_label.resolution}: 1024px`, included: true },
        { text: `${MESSAGES.vip.features_label.models}: 3 个`, included: true },
        { text: `${MESSAGES.vip.features_label.speed}: 标准`, included: true },
        { text: `${MESSAGES.vip.features_label.canvas}: 1 个项目`, included: true },
        { text: `${MESSAGES.vip.features_label.support}: 社区`, included: true },
      ],
    },
    {
      id: 'pro',
      name: MESSAGES.vip.pro,
      description: '专业创作者首选',
      price: '99',
      isRecommended: true,
      features: [
        { text: `${MESSAGES.vip.features_label.dailyGenerations}: 200 次`, included: true },
        { text: `${MESSAGES.vip.features_label.resolution}: 2048px`, included: true },
        { text: `${MESSAGES.vip.features_label.models}: 15 个`, included: true },
        { text: `${MESSAGES.vip.features_label.speed}: 2x 加速`, included: true },
        { text: `${MESSAGES.vip.features_label.canvas}: 50 个项目`, included: true },
        { text: `${MESSAGES.vip.features_label.support}: 优先客服`, included: true },
      ],
    },
    {
      id: 'max',
      name: MESSAGES.vip.max,
      description: '企业级无限创作',
      price: '299',
      isRecommended: false,
      features: [
        { text: `${MESSAGES.vip.features_label.dailyGenerations}: 无限`, included: true },
        { text: `${MESSAGES.vip.features_label.resolution}: 4096px`, included: true },
        { text: `${MESSAGES.vip.features_label.models}: 全部`, included: true },
        { text: `${MESSAGES.vip.features_label.speed}: 4x 加速`, included: true },
        { text: `${MESSAGES.vip.features_label.canvas}: 无限项目`, included: true },
        { text: `${MESSAGES.vip.features_label.support}: 专属客服`, included: true },
      ],
    },
  ]

  return (
    <section id="pricing" className={styles.vip}>
      <div className={homeStyles.inner}>
        {/* 标题区 */}
        <div className={homeStyles.header}>
          <h2 className={homeStyles.title}>
            <span className={homeStyles.titleGradient}>{MESSAGES.vip.title}</span>
          </h2>
          <p className={homeStyles.subtitle}>{MESSAGES.vip.subtitle}</p>
        </div>

        {/* 价格对比表 */}
        <div className={styles.table}>
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`${styles.plan} ${plan.isRecommended ? styles.recommended : ''}`}
            >
              {plan.isRecommended && (
                <span className={styles.recommendedBadge}>
                  {MESSAGES.vip.recommended}
                </span>
              )}

              <h3 className={styles.planName}>{plan.name}</h3>
              <p className={styles.planDesc}>{plan.description}</p>

              <div className={styles.planPrice}>
                <span className={styles.price}>¥{plan.price}</span>
                <span className={styles.priceUnit}>{MESSAGES.vip.month}</span>
              </div>

              {/* 权益列表 */}
              <ul className={styles.featureList}>
                {plan.features.map((feature) => (
                  <li key={feature.text} className={styles.featureItem}>
                    <span className={styles.featureCheck}>✓</span>
                    {feature.text}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.isRecommended ? 'primary' : 'gradientOutline'}
                size="lg"
                fullWidth
                onClick={() => handleSubscribe(plan.id)}
              >
                {plan.price === '0' ? '免费开始' : MESSAGES.vip.getStarted}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export { VipSection }
