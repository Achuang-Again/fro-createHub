import { useState, useCallback, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import { authService } from '@/services/authService'
import { MESSAGES } from '@/shared/constants/messages'
import {
  validateUsername,
  validatePhone,
  validatePassword,
  validateConfirmPassword,
  validateSmsCode,
  getPasswordStrength,
} from '@/shared/utils/validators'
import styles from './AuthPage.module.css'

/**
 * RegisterPage — 注册页
 *
 * 支持两种注册方式切换：
 * 1. 用户名 + 密码注册
 * 2. 手机号 + 验证码 + 密码注册
 *
 * 注册成功后自动登录并跳转 dashboard。
 * 背景复用首页粒子效果。
 */

/** 粒子动画配置 */
const PARTICLE_COUNT = 80
const CONNECT_DISTANCE = 150
const MOUSE_RADIUS = 120
const BASE_SPEED = 0.4

function RegisterPage() {
  const navigate = useNavigate()
  const { registerByUsername } = useAuth()
  const toast = useToast()

  // 注册方式：'username' | 'phone'
  const [mode, setMode] = useState('username')

  // 表单字段
  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [smsCode, setSmsCode] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [smsCountdown, setSmsCountdown] = useState(0)

  // 粒子背景
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let width = window.innerWidth
    let height = window.innerHeight

    function createParticles() {
      return Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * BASE_SPEED,
        vy: (Math.random() - 0.5) * BASE_SPEED,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      }))
    }
    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }
    function draw() {
      ctx.clearRect(0, 0, width, height)
      const particles = particlesRef.current
      const mouse = mouseRef.current
      for (const p of particles) {
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const distToMouse = Math.sqrt(dx * dx + dy * dy)
        if (distToMouse < MOUSE_RADIUS) {
          const force = (MOUSE_RADIUS - distToMouse) / MOUSE_RADIUS
          p.vx += (dx / distToMouse) * force * 0.03
          p.vy += (dy / distToMouse) * force * 0.03
        }
        p.vx *= 0.998
        p.vy *= 0.998
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > 1.5) {
          p.vx = (p.vx / speed) * 1.5
          p.vy = (p.vy / speed) * 1.5
        }
        p.x += p.vx
        p.y += p.vy
        const margin = 50
        if (p.x < -margin) p.x = width + margin
        if (p.x > width + margin) p.x = -margin
        if (p.y < -margin) p.y = height + margin
        if (p.y > height + margin) p.y = -margin
      }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < CONNECT_DISTANCE) {
            const alpha = (1 - dist / CONNECT_DISTANCE) * 0.15
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(192, 132, 252, ${p.opacity})`
        ctx.fill()
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(168, 85, 247, ${p.opacity * 0.1})`
        ctx.fill()
      }
      animationRef.current = requestAnimationFrame(draw)
    }
    function handleMouseMove(e) {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    function handleMouseLeave() {
      mouseRef.current = { x: -1000, y: -1000 }
    }
    resize()
    particlesRef.current = createParticles()
    window.addEventListener('resize', resize)
    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseleave', handleMouseLeave)
    animationRef.current = requestAnimationFrame(draw)
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  // 验证码倒计时
  useEffect(() => {
    if (smsCountdown <= 0) return
    const timer = setTimeout(() => setSmsCountdown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [smsCountdown])

  /** 表单校验 */
  const validate = useCallback(() => {
    const newErrors = {}

    if (mode === 'username') {
      const check = validateUsername(username)
      if (!check.valid) newErrors.username = check.message
    } else {
      const phoneCheck = validatePhone(phone)
      if (!phoneCheck.valid) newErrors.phone = phoneCheck.message
      const smsCheck = validateSmsCode(smsCode)
      if (!smsCheck.valid) newErrors.smsCode = smsCheck.message
    }

    const pwdCheck = validatePassword(password)
    if (!pwdCheck.valid) newErrors.password = pwdCheck.message

    const confirmCheck = validateConfirmPassword(confirmPassword, password)
    if (!confirmCheck.valid) newErrors.confirmPassword = confirmCheck.message

    if (!agreed) {
      newErrors.agreed = '请阅读并同意服务条款和隐私政策'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [mode, username, phone, smsCode, password, confirmPassword, agreed])

  /** 提交注册 */
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    try {
      if (mode === 'username') {
        await registerByUsername({ username: username.trim(), password })
        toast.show(MESSAGES.auth.registerSuccess, 'success')
        navigate('/dashboard', { replace: true })
      } else {
        // 手机号注册
        const response = await authService.registerByPhone({
          phone: phone.trim(),
          smsCode: smsCode.trim(),
          password,
        })
        if (response.code !== 0) {
          throw new Error(response.message || '注册失败')
        }
        // 手机号注册后同样存储 Token
        const { accessToken, refreshToken, userId } = response.data
        // 从 @/shared/services/storage/token 导入 tokenStorage 来存储
        const { tokenStorage } = await import('@/shared/services/storage/token')
        tokenStorage.set({ accessToken, refreshToken, userId })
        toast.show(MESSAGES.auth.registerSuccess, 'success')
        navigate('/dashboard', { replace: true })
      }
    } catch (err) {
      const message = err.response?.data?.message || err.message || '注册失败，请重试'
      toast.show(message, 'error')
    } finally {
      setIsSubmitting(false)
    }
  }, [mode, username, phone, smsCode, password, validate, registerByUsername, toast, navigate])

  /** 发送短信验证码 */
  const handleSendSms = useCallback(async () => {
    const phoneCheck = validatePhone(phone)
    if (!phoneCheck.valid) {
      setErrors((prev) => ({ ...prev, phone: phoneCheck.message }))
      return
    }
    try {
      await authService.sendSmsCode({ phone: phone.trim() })
      setSmsCountdown(60)
      toast.show('验证码已发送', 'success')
    } catch (err) {
      const message = err.response?.data?.message || '发送验证码失败'
      toast.show(message, 'error')
    }
  }, [phone, toast])

  /** 密码强度 */
  const strength = getPasswordStrength(password)

  return (
    <div className={styles.authPage}>
      <canvas ref={canvasRef} className={styles.particleCanvas} aria-hidden="true" />

      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>{MESSAGES.auth.registerTitle}</h1>
          <p className={styles.subtitle}>{MESSAGES.auth.registerSubtitle}</p>
        </div>

        {/* 注册方式切换 */}
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)' }}>
          <Button
            variant={mode === 'username' ? 'primary' : 'secondary'}
            size="sm"
            fullWidth
            onClick={() => setMode('username')}
          >
            {MESSAGES.auth.usernameRegister}
          </Button>
          <Button
            variant={mode === 'phone' ? 'primary' : 'secondary'}
            size="sm"
            fullWidth
            onClick={() => setMode('phone')}
          >
            {MESSAGES.auth.phoneRegister}
          </Button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {/* 用户名模式 */}
          {mode === 'username' && (
            <div className={styles.field}>
              <label className={styles.label} htmlFor="username">
                {MESSAGES.auth.username}
              </label>
              <div className={styles.inputWrapper}>
                <input
                  id="username"
                  className={`${styles.input} ${errors.username ? styles.inputError : ''}`}
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={MESSAGES.auth.usernamePlaceholder}
                  autoComplete="username"
                />
              </div>
              {errors.username && <span className={styles.errorText}>{errors.username}</span>}
            </div>
          )}

          {/* 手机号模式 */}
          {mode === 'phone' && (
            <>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="phone">
                  {MESSAGES.auth.phone}
                </label>
                <div className={styles.inputWrapper}>
                  <input
                    id="phone"
                    className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={MESSAGES.auth.phonePlaceholder}
                    autoComplete="tel"
                  />
                </div>
                {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="smsCode">
                  {MESSAGES.auth.smsCode}
                </label>
                <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                  <div className={styles.inputWrapper} style={{ flex: 1 }}>
                    <input
                      id="smsCode"
                      className={`${styles.input} ${errors.smsCode ? styles.inputError : ''}`}
                      type="text"
                      value={smsCode}
                      onChange={(e) => setSmsCode(e.target.value)}
                      placeholder={MESSAGES.auth.smsCodePlaceholder}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={handleSendSms}
                    disabled={smsCountdown > 0}
                    style={{ whiteSpace: 'nowrap' }}
                  >
                    {smsCountdown > 0 ? `${smsCountdown}s` : MESSAGES.auth.sendSms}
                  </Button>
                </div>
                {errors.smsCode && <span className={styles.errorText}>{errors.smsCode}</span>}
              </div>
            </>
          )}

          {/* 密码 */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="regPassword">
              {MESSAGES.auth.password}
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="regPassword"
                className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={MESSAGES.auth.passwordPlaceholder}
                autoComplete="new-password"
              />
              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? '隐藏密码' : '显示密码'}
              >
                {showPassword ? '🙈' : '👁'}
              </button>
            </div>
            {errors.password && <span className={styles.errorText}>{errors.password}</span>}
            {/* 密码强度指示器 */}
            {password && strength.level > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', marginTop: '4px' }}>
                <div style={{
                  flex: 1,
                  height: 3,
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--color-border)',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${(strength.level / 3) * 100}%`,
                    height: '100%',
                    background: strength.color,
                    borderRadius: 'var(--radius-full)',
                    transition: 'width var(--transition-fast)',
                  }} />
                </div>
                <span style={{ fontSize: 'var(--font-size-xs)', color: strength.color }}>
                  {strength.label}
                </span>
              </div>
            )}
          </div>

          {/* 确认密码 */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="confirmPassword">
              {MESSAGES.auth.confirmPassword}
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="confirmPassword"
                className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={MESSAGES.auth.confirmPasswordPlaceholder}
                autoComplete="new-password"
              />
            </div>
            {errors.confirmPassword && <span className={styles.errorText}>{errors.confirmPassword}</span>}
          </div>

          {/* 同意条款 */}
          <div className={styles.field}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                style={{ accentColor: 'var(--color-primary)' }}
              />
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                {MESSAGES.auth.agreeTerms}
                <Link to="#" style={{ color: 'var(--color-primary-light)', margin: '0 2px' }}>
                  {MESSAGES.auth.termsOfService}
                </Link>
                和
                <Link to="#" style={{ color: 'var(--color-primary-light)', margin: '0 2px' }}>
                  {MESSAGES.auth.privacyPolicy}
                </Link>
              </span>
            </label>
            {errors.agreed && <span className={styles.errorText}>{errors.agreed}</span>}
          </div>

          {/* 注册按钮 */}
          <div className={styles.submitButton}>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isSubmitting}
            >
              {MESSAGES.auth.registerButton}
            </Button>
          </div>
        </form>

        {/* 切换到登录 */}
        <p className={styles.switchText}>
          {MESSAGES.auth.hasAccount}
          <Link to="/login" className={styles.switchLink}>
            {MESSAGES.auth.goLogin}
          </Link>
        </p>
      </div>
    </div>
  )
}

export { RegisterPage }
