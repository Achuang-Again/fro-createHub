import { useState, useCallback } from 'react'
import { useAuth } from '@/shared/context/AuthContext'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import { profileService } from '@/services/profileService'
import { MESSAGES } from '@/shared/constants/messages'
import styles from './Dashboard.module.css'

/**
 * DashboardProfile — 个人资料编辑子页
 *
 * 支持编辑昵称、性别、生日等字段，调用 PUT /api/v1/um/profile/me 更新。
 * 头像上传通过 URL 输入实现（后续可接入文件上传）。
 */
function DashboardProfile() {
  const { user, updateUser } = useAuth()
  const toast = useToast()

  const [nickname, setNickname] = useState(user?.nickname || '')
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '')
  const [gender, setGender] = useState(user?.gender ?? 0)
  const [birthday, setBirthday] = useState(user?.birthday || '')
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = useCallback(async (e) => {
    e.preventDefault()
    setIsSaving(true)
    try {
      const body = {}
      if (nickname.trim() !== (user?.nickname || '')) body.nickname = nickname.trim()
      if (avatarUrl.trim() !== (user?.avatarUrl || '')) body.avatarUrl = avatarUrl.trim()
      if (gender !== (user?.gender ?? 0)) body.gender = gender
      if (birthday !== (user?.birthday || '')) body.birthday = birthday

      if (Object.keys(body).length === 0) {
        toast.show('没有需要更新的内容', 'info')
        return
      }

      const response = await profileService.updateProfile(body)
      if (response.code === 0) {
        updateUser(response.data)
        toast.show(MESSAGES.dashboard.saveSuccess, 'success')
      } else {
        throw new Error(response.message || MESSAGES.dashboard.saveFailed)
      }
    } catch (err) {
      const message = err.response?.data?.message || err.message || MESSAGES.dashboard.saveFailed
      toast.show(message, 'error')
    } finally {
      setIsSaving(false)
    }
  }, [nickname, avatarUrl, gender, birthday, user, updateUser, toast])

  return (
    <div>
      <h2 className={styles.pageTitle}>{MESSAGES.dashboard.profile}</h2>

      <div className={styles.card}>
        {/* 头像区 */}
        <div className={styles.avatarSection}>
          <div className={styles.avatarLarge}>
            {avatarUrl ? (
              <img src={avatarUrl} alt={nickname || '头像'} />
            ) : (
              (nickname || 'U')[0].toUpperCase()
            )}
          </div>
          <div>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
              {MESSAGES.dashboard.avatarUpload}
            </p>
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
              请输入头像 URL
            </p>
          </div>
        </div>

        <form className={styles.formGroup} onSubmit={handleSave}>
          {/* 头像 URL */}
          <div className={styles.formRow}>
            <label className={styles.formLabel}>头像 URL</label>
            <input
              className={styles.formInput}
              type="url"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://example.com/avatar.jpg"
            />
          </div>

          {/* 昵称 */}
          <div className={styles.formRow}>
            <label className={styles.formLabel}>{MESSAGES.dashboard.nickname}</label>
            <input
              className={styles.formInput}
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder={MESSAGES.dashboard.nicknamePlaceholder}
            />
          </div>

          {/* 性别 */}
          <div className={styles.formRow}>
            <label className={styles.formLabel}>{MESSAGES.dashboard.gender}</label>
            <select
              className={styles.formSelect}
              value={gender}
              onChange={(e) => setGender(Number(e.target.value))}
            >
              <option value={0}>{MESSAGES.dashboard.genderUnknown}</option>
              <option value={1}>{MESSAGES.dashboard.genderMale}</option>
              <option value={2}>{MESSAGES.dashboard.genderFemale}</option>
            </select>
          </div>

          {/* 生日 */}
          <div className={styles.formRow}>
            <label className={styles.formLabel}>{MESSAGES.dashboard.birthday}</label>
            <input
              className={styles.formInput}
              type="date"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
            />
          </div>

          <div style={{ marginTop: 'var(--spacing-md)' }}>
            <Button type="submit" variant="primary" loading={isSaving}>
              {MESSAGES.dashboard.updateProfile}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export { DashboardProfile }
