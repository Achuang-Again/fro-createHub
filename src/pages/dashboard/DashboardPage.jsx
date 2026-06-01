import { useState, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { MESSAGES } from '@/shared/constants/messages'
import { DashboardOverview } from './DashboardOverview'
import { DashboardProfile } from './DashboardProfile'
import { DashboardVip } from './DashboardVip'
import { DashboardSecurity } from './DashboardSecurity'
import styles from './Dashboard.module.css'

/**
 * DashboardPage — 用户中心主页面
 *
 * 左侧边栏导航，右侧内容区切换子页：
 * - overview: 信息概览
 * - profile: 个人资料
 * - vip: VIP 会员
 * - security: 账号安全
 *
 * 通过 URL 参数 ?tab=xxx 控制当前激活的子页。
 */
function DashboardPage() {
  const { user } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') || 'overview'

  const handleTabChange = useCallback((tab) => {
    setSearchParams({ tab })
  }, [setSearchParams])

  /** 侧边栏导航项配置 */
  const navItems = [
    { key: 'overview', label: MESSAGES.dashboard.overview, icon: '📊' },
    { key: 'profile', label: MESSAGES.dashboard.profile, icon: '👤' },
    { key: 'vip', label: MESSAGES.dashboard.vip, icon: '💎' },
    { key: 'security', label: MESSAGES.dashboard.security, icon: '🔒' },
  ]

  /** 根据 tab 渲染对应子页 */
  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <DashboardProfile />
      case 'vip':
        return <DashboardVip />
      case 'security':
        return <DashboardSecurity />
      case 'overview':
      default:
        return <DashboardOverview />
    }
  }

  return (
    <div className={styles.dashboard}>
      {/* 左侧边栏 */}
      <aside className={styles.sidebar}>
        <div className={styles.userBrief}>
          <div className={styles.avatar}>
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.nickname || ''} />
            ) : (
              (user?.nickname || 'U')[0]?.toUpperCase()
            )}
          </div>
          <div>
            <div className={styles.userName}>{user?.nickname || '用户'}</div>
            {user?.vipActive ? (
              <span className={`${styles.vipBadge} ${styles.vipBadgeActive}`}>
                VIP
              </span>
            ) : (
              <span className={`${styles.vipBadge} ${styles.vipBadgeInactive}`}>
                {MESSAGES.dashboard.freeUser}
              </span>
            )}
          </div>
        </div>

        {navItems.map((item) => (
          <button
            key={item.key}
            className={`${styles.navItem} ${activeTab === item.key ? styles.navItemActive : ''}`}
            onClick={() => handleTabChange(item.key)}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </aside>

      {/* 右侧内容区 */}
      <main className={styles.main}>
        {renderContent()}
      </main>
    </div>
  )
}

export { DashboardPage }
