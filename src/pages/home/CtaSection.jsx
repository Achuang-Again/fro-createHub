import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { MESSAGES } from '@/shared/constants/messages'
import { Button } from '@/components/ui/Button'
import homeStyles from './HomePage.module.css'
import styles from './CtaSection.module.css'

/**
 * CtaSection — 底部行动号召区域
 * 渐变背景 + 再次鼓励注册
 */
function CtaSection() {
  const navigate = useNavigate()

  const handleRegister = useCallback(() => {
    // TODO: 集成后端 API — 注册逻辑
    navigate('/register')
  }, [navigate])

  return (
    <section className={styles.cta}>
      <div className={`${homeStyles.inner} ${styles.content}`}>
        <h2 className={styles.title}>{MESSAGES.cta.title}</h2>
        <p className={styles.subtitle}>{MESSAGES.cta.subtitle}</p>
        <Button variant="primary" size="lg" onClick={handleRegister}>
          {MESSAGES.cta.button}
        </Button>
      </div>
    </section>
  )
}

export { CtaSection }
