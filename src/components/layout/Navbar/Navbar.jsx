import { useState, useEffect, useCallback, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { useToast } from '@/components/ui/Toast'
import { MESSAGES } from '@/shared/constants/messages'
import { Button } from '@/components/ui/Button'
import styles from './Navbar.module.css'

/**
 * Navbar — 全局导航栏
 *
 * 特性：透明背景 → 滚动后渐变毛玻璃效果，移动端汉堡菜单。
 * 已登录状态显示用户头像和下拉菜单，提供退出登录等功能。
 */
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuth()
  const toast = useToast()
  const userMenuRef = useRef(null)

  // 监听滚动，切换导航栏背景
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 点击外部关闭用户菜单
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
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
    navigate('/dashboard')
    setIsMobileMenuOpen(false)
  }, [navigate])

  const handleLogout = useCallback(async () => {
    await logout()
    setShowUserMenu(false)
    setIsMobileMenuOpen(false)
    toast.show('已退出登录', 'info')
    navigate('/')
  }, [logout, navigate, toast])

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
          {isAuthenticated ? (
            <div className={styles.userMenuWrapper} ref={userMenuRef}>
              <button
                className={styles.userAvatar}
                onClick={() => setShowUserMenu((prev) => !prev)}
                aria-label="用户菜单"
                aria-expanded={showUserMenu}
              >
                {user?.avatarUrl ? (
                  <img src={user.avatarUrl} alt={user.nickname || ''} className={styles.avatarImg} />
                ) : (
                  <span className={styles.avatarPlaceholder}>
                    {(user?.nickname || 'U')[0].toUpperCase()}
                  </span>
                )}
              </button>
              {showUserMenu && (
                <div className={styles.userDropdown}>
                  <div className={styles.dropdownHeader}>
                    <span className={styles.dropdownName}>{user?.nickname || '用户'}</span>
                  </div>
                  <button className={styles.dropdownItem} onClick={handleDashboardClick}>
                    📊 {MESSAGES.nav.dashboard}
                  </button>
                  <button className={styles.dropdownItem} onClick={() => { navigate('/vip'); setShowUserMenu(false) }}>
                    💎 VIP 会员
                  </button>
                  <div className={styles.dropdownDivider} />
                  <button className={styles.dropdownItem} onClick={handleLogout}>
                    🚪 退出登录
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={handleLoginClick}>
                {MESSAGES.nav.login}
              </Button>
              <Button variant="gradientOutline" size="sm" onClick={handleRegisterClick}>
                {MESSAGES.nav.register}
              </Button>
            </>
          )}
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
        {isAuthenticated ? (
          <>
            <Button variant="primary" size="sm" fullWidth onClick={handleDashboardClick}>
              📊 {MESSAGES.nav.dashboard}
            </Button>
            <Button variant="ghost" size="sm" fullWidth onClick={() => { navigate('/vip'); setIsMobileMenuOpen(false) }}>
              💎 VIP 会员
            </Button>
            <Button variant="ghost" size="sm" fullWidth onClick={handleLogout}>
              🚪 退出登录
            </Button>
          </>
        ) : (
          <>
            <Button variant="primary" size="sm" fullWidth onClick={handleDashboardClick}>
              {MESSAGES.nav.dashboard}
            </Button>
            <Button variant="ghost" size="sm" fullWidth onClick={handleLoginClick}>
              {MESSAGES.nav.login}
            </Button>
            <Button variant="gradientOutline" size="sm" fullWidth onClick={handleRegisterClick}>
              {MESSAGES.nav.register}
            </Button>
          </>
        )}
      </div>
    </nav>
  )
}

export { Navbar }
