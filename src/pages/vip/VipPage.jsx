import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import { vipService } from '@/services/vipService'
import { MESSAGES } from '@/shared/constants/messages'
import styles from './VipPage.module.css'

/**
 * VipPage — VIP 套餐选择页（独立页面）
 *
 * 展示所有 VIP 等级套餐卡片，支持开通、升级操作。
 * 当前为静态展示，后续接入真实支付流程。
 */

/** 套餐配置 */
const PLANS = [
  {
    levelCode: '',
    name: MESSAGES.vipPage.free,
    price: '0',
    desc: '免费体验基础功能',
    isHighlight: false,
    features: [
      { text: `${MESSAGES.vipPage.features.dailyGenerations}: 10`, ok: true },
      { text: `${MESSAGES.vipPage.features.resolution}: 1024`, ok: true },
      { text: `${MESSAGES.vipPage.features.models}: 3`, ok: true },
      { text: `${MESSAGES.vipPage.features.speed}: 标准`, ok: true },
      { text: `${MESSAGES.vipPage.features.concurrent}: 1`, ok: true },
      { text: `${MESSAGES.vipPage.features.commercial}`, ok: false },
    ],
  },
  {
    levelCode: 'vip_bronze',
    name: MESSAGES.vipPage.bronze,
    price: '19.90',
    desc: '适合个人创作者',
    isHighlight: false,
    features: [
      { text: `${MESSAGES.vipPage.features.dailyGenerations}: 50`, ok: true },
      { text: `${MESSAGES.vipPage.features.resolution}: 2048`, ok: true },
      { text: `${MESSAGES.vipPage.features.models}: 5`, ok: true },
      { text: `${MESSAGES.vipPage.features.speed}: 1.5x 加速`, ok: true },
      { text: `${MESSAGES.vipPage.features.concurrent}: 2`, ok: true },
      { text: `${MESSAGES.vipPage.features.commercial}`, ok: false },
    ],
  },
  {
    levelCode: 'vip_gold',
    name: MESSAGES.vipPage.gold,
    price: '39.90',
    desc: '推荐！适合专业创作者',
    isHighlight: true,
    features: [
      { text: `${MESSAGES.vipPage.features.dailyGenerations}: 200`, ok: true },
      { text: `${MESSAGES.vipPage.features.resolution}: 4096`, ok: true },
      { text: `${MESSAGES.vipPage.features.models}: 10`, ok: true },
      { text: `${MESSAGES.vipPage.features.speed}: 3x 加速`, ok: true },
      { text: `${MESSAGES.vipPage.features.concurrent}: 5`, ok: true },
      { text: `${MESSAGES.vipPage.features.commercial}`, ok: false },
    ],
  },
  {
    levelCode: 'vip_platinum',
    name: MESSAGES.vipPage.platinum,
    price: '79.90',
    desc: '顶级创作者之选',
    isHighlight: false,
    features: [
      { text: `${MESSAGES.vipPage.features.dailyGenerations}: 无限`, ok: true },
      { text: `${MESSAGES.vipPage.features.resolution}: 8192`, ok: true },
      { text: `${MESSAGES.vipPage.features.models}: 全部`, ok: true },
      { text: `${MESSAGES.vipPage.features.speed}: 5x 加速`, ok: true },
      { text: `${MESSAGES.vipPage.features.concurrent}: 20`, ok: true },
      { text: `${MESSAGES.vipPage.features.commercial}`, ok: true },
    ],
  },
]

function VipPage() {
  const { isAuthenticated } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const [vipStatus, setVipStatus] = useState(null)

  useEffect(() => {
    if (isAuthenticated) {
      vipService.getVipStatus()
        .then((res) => {
          if (res.code === 0) setVipStatus(res.data)
        })
        .catch(() => { /* 静默失败 */ })
    }
  }, [isAuthenticated])

  const handleAction = (plan) => {
    if (!isAuthenticated) {
      toast.show('请先登录', 'warning')
      navigate('/login?redirect=/vip')
      return
    }

    if (!plan.levelCode) {
      // 免费版，跳转首页
      navigate('/')
      return
    }

    // TODO: 集成支付 SDK
    toast.show(MESSAGES.vipPage.payHint, 'info')
  }

  const formatExpireTime = (timeStr) => {
    if (!timeStr) return ''
    try {
      return new Date(timeStr).toLocaleDateString('zh-CN', {
        year: 'numeric', month: '2-digit', day: '2-digit',
      })
    } catch { return timeStr }
  }

  return (
    <div className={styles.vipPage}>
      <div className={styles.header}>
        <h1 className={styles.title}>{MESSAGES.vipPage.title}</h1>
        <p className={styles.subtitle}>{MESSAGES.vipPage.subtitle}</p>
      </div>

      {/* 当前 VIP 状态提示 */}
      {isAuthenticated && vipStatus?.active && (
        <div className={styles.vipBanner}>
          <div>
            <span className={styles.level}>
              {MESSAGES.vipPage.currentPlan}：{vipStatus.levelName}
            </span>
          </div>
          <div className={styles.expire}>
            {MESSAGES.vipPage.expiresAt}：{formatExpireTime(vipStatus.expireTime)}
          </div>
        </div>
      )}

      {/* 套餐卡片网格 */}
      <div className={styles.plansGrid}>
        {PLANS.map((plan) => (
          <div
            key={plan.levelCode || 'free'}
            className={`${styles.planCard} ${plan.isHighlight ? styles.planCardHighlight : ''}`}
          >
            {plan.isHighlight && (
              <div className={styles.recommendedBadge}>
                {MESSAGES.vipPage.recommended}
              </div>
            )}

            <h3 className={styles.planName}>{plan.name}</h3>
            <div className={styles.planPrice}>
              ¥{plan.price}
              <span className={styles.planPriceUnit}>
                {plan.price !== '0' ? MESSAGES.vipPage.month : ''}
              </span>
            </div>
            <p className={styles.planDesc}>{plan.desc}</p>

            <ul className={styles.planFeatures}>
              {plan.features.map((feature, i) => (
                <li key={i} className={styles.planFeature}>
                  <span className={feature.ok ? styles.featureCheck : styles.featureCross}>
                    {feature.ok ? '✓' : '✗'}
                  </span>
                  {feature.text}
                </li>
              ))}
            </ul>

            <Button
              variant={plan.isHighlight ? 'primary' : 'gradientOutline'}
              fullWidth
              size="lg"
              onClick={() => handleAction(plan)}
            >
              {plan.price === '0' ? MESSAGES.nav.startCreating : MESSAGES.vipPage.subscribe}
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

export { VipPage }
