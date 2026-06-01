import { useAuth } from '@/shared/context/AuthContext'
import { Link } from 'react-router-dom'
import { MESSAGES } from '@/shared/constants/messages'
import styles from './Dashboard.module.css'

/**
 * DashboardOverview — 信息概览子页
 *
 * 展示用户头像、昵称、VIP等级标签、账户余额等概览信息。
 */
function DashboardOverview() {
  const { user } = useAuth()

  return (
    <div>
      <h2 className={styles.pageTitle}>{MESSAGES.dashboard.overview}</h2>

      {/* 欢迎卡片 */}
      <div className={styles.card}>
        <div className={styles.avatarSection}>
          <div className={styles.avatarLarge}>
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.nickname || '用户'} />
            ) : (
              (user?.nickname || 'U')[0].toUpperCase()
            )}
          </div>
          <div>
            <h3 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
              {MESSAGES.dashboard.welcome}，{user?.nickname || '用户'}
            </h3>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 4 }}>
              {user?.userId ? `${MESSAGES.dashboard.memberSince} ID: ${user.userId}` : ''}
            </p>
          </div>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className={styles.overviewGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>💎</div>
          <div>
            <div className={styles.statValue}>
              {MESSAGES.dashboard.freeUser}
            </div>
            <div className={styles.statLabel}>
              <Link to="/dashboard?tab=vip" style={{ color: 'var(--color-primary-light)' }}>
                {MESSAGES.dashboard.goVip} →
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>💰</div>
          <div>
            <div className={styles.statValue}>0.00</div>
            <div className={styles.statLabel}>{MESSAGES.dashboard.accountBalance}</div>
          </div>
        </div>
      </div>

      {/* 最近动态 */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>{MESSAGES.dashboard.recentActivity}</h3>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)' }}>
          {MESSAGES.dashboard.noActivity}
        </p>
      </div>
    </div>
  )
}

export { DashboardOverview }
