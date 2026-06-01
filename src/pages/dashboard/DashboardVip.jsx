import { useState, useEffect, useCallback } from 'react'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import { vipService } from '@/services/vipService'
import { MESSAGES } from '@/shared/constants/messages'
import styles from './Dashboard.module.css'

/**
 * DashboardVip — VIP 会员子页（内嵌 Dashboard）
 *
 * 展示当前 VIP 等级、到期时间，提供续费/升级按钮。
 * 数据通过 GET /api/v1/um/vip/me 获取。
 */
function DashboardVip() {
  const toast = useToast()

  const [vipStatus, setVipStatus] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    vipService.getVipStatus()
      .then((res) => {
        if (!cancelled && res.code === 0) {
          setVipStatus(res.data)
        }
      })
      .catch(() => {
        if (!cancelled) {
          toast.show('获取 VIP 信息失败', 'error')
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })
    return () => { cancelled = true }
  }, [toast])

  /** 生成幂等键 */
  const generateIdempotencyKey = useCallback(() => {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`
  }, [])

  /** 续费 */
  const handleRenew = useCallback(async () => {
    if (!vipStatus?.active) return
    // TODO: 集成支付 SDK — 当前弹出提示
    const idempotencyKey = generateIdempotencyKey()
    try {
      await vipService.renew({
        levelCode: vipStatus.levelCode,
        durationDays: 30,
        orderNo: idempotencyKey,
        paidAmount: 29.90,
        idempotencyKey,
      })
      toast.show('续费成功', 'success')
      // 重新获取状态
      const res = await vipService.getVipStatus()
      if (res.code === 0) setVipStatus(res.data)
    } catch (err) {
      const message = err.response?.data?.message || '续费失败'
      toast.show(message, 'error')
    }
  }, [vipStatus, generateIdempotencyKey, toast])

  /** 格式化到期时间 */
  const formatExpireTime = (timeStr) => {
    if (!timeStr) return MESSAGES.vipPage.neverExpires
    try {
      const d = new Date(timeStr)
      return d.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return timeStr
    }
  }

  if (isLoading) {
    return (
      <div>
        <h2 className={styles.pageTitle}>{MESSAGES.dashboard.vip}</h2>
        <p style={{ color: 'var(--color-text-tertiary)' }}>{MESSAGES.common.loading}</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className={styles.pageTitle}>{MESSAGES.dashboard.vip}</h2>

      {vipStatus?.active ? (
        <div className={styles.vipStatusCard}>
          <div className={styles.vipLevel}>
            {vipStatus.levelName || 'VIP'}
          </div>
          <div className={styles.vipExpire}>
            {MESSAGES.vipPage.expiresAt}：{formatExpireTime(vipStatus.expireTime)}
          </div>
          <div className={styles.vipActions}>
            <Button variant="primary" onClick={handleRenew}>
              {MESSAGES.vipPage.renew}
            </Button>
            <Button
              variant="gradientOutline"
              onClick={() => {
                // TODO: 集成支付 SDK
                toast.show(MESSAGES.vipPage.payHint, 'info')
              }}
            >
              {MESSAGES.vipPage.upgrade}
            </Button>
          </div>
        </div>
      ) : (
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>{MESSAGES.vipPage.currentPlan}：{MESSAGES.vipPage.free}</h3>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-lg)' }}>
            {MESSAGES.vipPage.subtitle}
          </p>
          <Button
            variant="primary"
            onClick={() => {
              window.location.href = '/vip'
            }}
          >
            {MESSAGES.dashboard.goVip}
          </Button>
        </div>
      )}

      {/* 等级对比简表 */}
      <div className={styles.card} style={{ marginTop: 'var(--spacing-lg)' }}>
        <h3 className={styles.cardTitle}>VIP 等级对比</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <th style={thStyle}>权益</th>
                <th style={thStyle}>{MESSAGES.vipPage.free}</th>
                <th style={{ ...thStyle, color: 'var(--color-warning)' }}>{MESSAGES.vipPage.gold}</th>
                <th style={{ ...thStyle, color: 'var(--color-secondary)' }}>{MESSAGES.vipPage.platinum}</th>
              </tr>
            </thead>
            <tbody>
              {[
                [MESSAGES.vipPage.features.dailyGenerations, '10', '100', '500'],
                [MESSAGES.vipPage.features.resolution, '1024', '2048', '4096'],
                [MESSAGES.vipPage.features.models, '3', '10', '全部'],
                [MESSAGES.vipPage.features.speed, '标准', '2x 加速', '4x 加速'],
                [MESSAGES.vipPage.features.concurrent, '1', '3', '10'],
                [MESSAGES.vipPage.features.commercial, '✗', '✗', '✓'],
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  {row.map((cell, j) => (
                    <td key={j} style={tdStyle}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

const thStyle = {
  padding: '10px 12px',
  textAlign: 'left',
  fontWeight: 600,
  color: 'var(--color-text-secondary)',
}

const tdStyle = {
  padding: '10px 12px',
  color: 'var(--color-text-primary)',
}

export { DashboardVip }
