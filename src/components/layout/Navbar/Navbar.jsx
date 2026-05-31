import { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MESSAGES } from '@/shared/constants/messages'
import { Button } from '@/components/ui/Button'
import styles from './Navbar.module.css'

/**
 * Navbar — 全局导航栏
 * 特性：透明背景 → 滚动后渐变毛玻璃效果，移动端汉堡菜单
 * 登录/注册按钮导向对应路由
 */
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()

  // 监听滚动，切换导航栏背景
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    // 初始检查（页面可能不是从顶部加载）
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLoginClick = useCallback(() => {
    navigate('/login')
    setIsMobileMenuOpen(false)
  }, [navigate])

  const handleRegisterClick = useCallback(() => {
    navigate('/register')
    setIsMobileMenuOpen(false)
  }, [navigate])

  const handleDashboardClick = useCallback(() => {
    // TODO: 集成后端 API — 检查登录状态
    // 若未登录则弹出登录提示弹窗，已登录则跳转 /dashboard
    navigate('/dashboard')
    setIsMobileMenuOpen(false)
  }, [navigate])

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev)
  }, [])

  const navItems = [
    { label: MESSAGES.nav.home, to: '/' },
    { label: MESSAGES.nav.features, to: '/#features' },
    { label: MESSAGES.nav.pricing, to: '/#pricing' },
    { label: MESSAGES.nav.about, to: '/#about' },
  ]

  return (
    <nav
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}
      role="navigation"
      aria-label="主导航"
    >
      <div className={styles.inner}>
        {/* Logo */}
        <Link to="/" className={styles.logo} aria-label="CreateHub 首页">
          <span className={styles.logoIcon}>✦</span>
          <span className={styles.logoGradient}>CreateHub</span>
        </Link>

        {/* 桌面端导航链接 */}
        <div className={styles.navLinks}>
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </div>

        {/* 桌面端操作按钮 */}
        <div className={styles.actions}>
          <Button variant="ghost" size="sm" onClick={handleDashboardClick}>
            {MESSAGES.nav.dashboard}
          </Button>
          <Button variant="ghost" size="sm" onClick={handleLoginClick}>
            {MESSAGES.nav.login}
          </Button>
          <Button variant="gradientOutline" size="sm" onClick={handleRegisterClick}>
            {MESSAGES.nav.register}
          </Button>
        </div>

        {/* 移动端汉堡菜单按钮 */}
        <button
          className={styles.menuButton}
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? '关闭菜单' : '打开菜单'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* 移动端菜单 */}
      <div
        className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileMenuOpen : ''}`}
        role="menu"
      >
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={styles.mobileNavLink}
            role="menuitem"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Button variant="primary" size="sm" fullWidth onClick={handleDashboardClick}>
          {MESSAGES.nav.dashboard}
        </Button>
        <Button variant="ghost" size="sm" fullWidth onClick={handleLoginClick}>
          {MESSAGES.nav.login}
        </Button>
        <Button variant="gradientOutline" size="sm" fullWidth onClick={handleRegisterClick}>
          {MESSAGES.nav.register}
        </Button>
      </div>
    </nav>
  )
}

export { Navbar }
