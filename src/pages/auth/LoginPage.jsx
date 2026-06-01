import { useState, useCallback, useRef, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { useToast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import { MESSAGES } from '@/shared/constants/messages'
import { validateUsername, validatePassword } from '@/shared/utils/validators'
import styles from './AuthPage.module.css'

/**
 * LoginPage — 登录页
 *
 * 支持用户名/手机号 + 密码登录。
 * 登录成功后存储 Token，跳转到用户中心或之前访问的页面。
 * 背景复用首页粒子效果。
 */

/** 粒子动画配置（与 ParticleBackground 保持一致） */
const PARTICLE_COUNT = 80
const CONNECT_DISTANCE = 150
const MOUSE_RADIUS = 120
const BASE_SPEED = 0.4

function LoginPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { login } = useAuth()
  const toast = useToast()

  const [principal, setPrincipal] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // 粒子背景
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const animationRef = useRef(null)

  /** 初始化粒子背景 */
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

  /** 表单校验 */
  const validate = useCallback(() => {
    const newErrors = {}
    // 登录主体可以是用户名或手机号
    if (!principal.trim()) {
      newErrors.principal = '请输入用户名或手机号'
    } else if (principal.trim().length < 2) {
      newErrors.principal = '请输入有效的用户名或手机号'
    }
    const pwdCheck = validatePassword(password)
    if (!pwdCheck.valid) {
      newErrors.password = pwdCheck.message
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [principal, password])

  /** 提交登录 */
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    try {
      await login({ principal: principal.trim(), password })
      toast.show(MESSAGES.auth.loginSuccess, 'success')
      // 跳转到 redirect 目标页或默认 dashboard
      const redirectTo = searchParams.get('redirect') || '/dashboard'
      navigate(redirectTo, { replace: true })
    } catch (err) {
      const message = err.response?.data?.message || err.message || '登录失败，请重试'
      toast.show(message, 'error')
    } finally {
      setIsSubmitting(false)
    }
  }, [principal, password, validate, login, toast, navigate, searchParams])

  /** 忘记密码 */
  const handleForgotPassword = useCallback(() => {
    toast.show('请联系客服重置密码', 'info')
  }, [toast])

  return (
    <div className={styles.authPage}>
      {/* 粒子背景 */}
      <canvas ref={canvasRef} className={styles.particleCanvas} aria-hidden="true" />

      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>{MESSAGES.auth.loginTitle}</h1>
          <p className={styles.subtitle}>{MESSAGES.auth.loginSubtitle}</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {/* 用户名 / 手机号 */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="principal">
              {MESSAGES.auth.username} / {MESSAGES.auth.phone}
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="principal"
                className={`${styles.input} ${errors.principal ? styles.inputError : ''}`}
                type="text"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
                placeholder="请输入用户名或手机号"
                autoComplete="username"
              />
            </div>
            {errors.principal && <span className={styles.errorText}>{errors.principal}</span>}
          </div>

          {/* 密码 */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="password">
              {MESSAGES.auth.password}
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="password"
                className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={MESSAGES.auth.passwordPlaceholder}
                autoComplete="current-password"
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
          </div>

          {/* 忘记密码 */}
          <div className={styles.forgotPassword}>
            <button
              type="button"
              className={styles.forgotLink}
              onClick={handleForgotPassword}
            >
              {MESSAGES.auth.forgotPassword}
            </button>
          </div>

          {/* 登录按钮 */}
          <div className={styles.submitButton}>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isSubmitting}
            >
              {MESSAGES.auth.loginButton}
            </Button>
          </div>
        </form>

        {/* 切换到注册 */}
        <p className={styles.switchText}>
          {MESSAGES.auth.noAccount}
          <Link to="/register" className={styles.switchLink}>
            {MESSAGES.auth.goRegister}
          </Link>
        </p>
      </div>
    </div>
  )
}

export { LoginPage }
