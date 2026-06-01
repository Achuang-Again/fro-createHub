import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import { authService } from '@/services/authService'
import { MESSAGES } from '@/shared/constants/messages'
import styles from './Dashboard.module.css'

/**
 * DashboardSecurity — 账号安全子页
 *
 * 包含：修改密码（占位）、踢掉所有设备、注销账号。
 * 注销账号需要二次确认弹窗。
 */
function DashboardSecurity() {
  const { logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const [showDeactivateModal, setShowDeactivateModal] = useState(false)
  const [isDeactivating, setIsDeactivating] = useState(false)
  const [isKicking, setIsKicking] = useState(false)

  /** 踢掉所有设备 */
  const handleKickAll = useCallback(async () => {
    setIsKicking(true)
    try {
      await authService.kickAll()
      toast.show(MESSAGES.security.kickAllSuccess, 'success')
    } catch (err) {
      const message = err.response?.data?.message || '操作失败'
      toast.show(message, 'error')
    } finally {
      setIsKicking(false)
    }
  }, [toast])

  /** 注销账号 */
  const handleDeactivate = useCallback(async () => {
    setIsDeactivating(true)
    try {
      await authService.deactivate()
      toast.show('账号已注销', 'success')
      // 清除本地状态并跳转首页
      await logout()
      navigate('/', { replace: true })
    } catch (err) {
      const message = err.response?.data?.message || '注销失败'
      toast.show(message, 'error')
    } finally {
      setIsDeactivating(false)
      setShowDeactivateModal(false)
    }
  }, [logout, navigate, toast])

  return (
    <div>
      <h2 className={styles.pageTitle}>{MESSAGES.security.title}</h2>

      {/* 修改密码（占位） */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>{MESSAGES.security.changePassword}</h3>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-md)' }}>
          {MESSAGES.security.changePasswordHint}
        </p>
        <Button variant="secondary" onClick={() => toast.show(MESSAGES.security.changePasswordHint, 'info')}>
          {MESSAGES.security.changePasswordButton}
        </Button>
      </div>

      {/* 踢掉所有设备 */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>{MESSAGES.security.kickAllTitle}</h3>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-md)' }}>
          {MESSAGES.security.kickAllDesc}
        </p>
        <Button variant="secondary" onClick={handleKickAll} loading={isKicking}>
          {MESSAGES.security.kickAllButton}
        </Button>
      </div>

      {/* 危险区域：注销账号 */}
      <div className={styles.dangerZone}>
        <h3 className={styles.dangerTitle}>{MESSAGES.security.deactivateTitle}</h3>
        <p className={styles.dangerDesc}>
          {MESSAGES.security.deactivateWarning}
        </p>
        <Button
          variant="primary"
          onClick={() => setShowDeactivateModal(true)}
          style={{ background: 'var(--color-error)', color: '#fff' }}
        >
          {MESSAGES.security.deactivateButton}
        </Button>
      </div>

      {/* 注销确认弹窗 */}
      {showDeactivateModal && (
        <div className={styles.modalOverlay} onClick={() => setShowDeactivateModal(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>{MESSAGES.security.deactivateTitle}</h3>
            <p className={styles.modalText}>
              {MESSAGES.security.deactivateWarning}<br /><br />
              <strong>{MESSAGES.security.deactivateConfirm}</strong>
            </p>
            <div className={styles.modalActions}>
              <Button variant="secondary" onClick={() => setShowDeactivateModal(false)}>
                {MESSAGES.common.cancel}
              </Button>
              <Button
                variant="primary"
                onClick={handleDeactivate}
                loading={isDeactivating}
                style={{ background: 'var(--color-error)', color: '#fff' }}
              >
                {MESSAGES.common.confirm}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export { DashboardSecurity }
