import { HeroSection } from './HeroSection'
import { FeaturesSection } from './FeaturesSection'
import { StatsSection } from './StatsSection'
import { VipSection } from './VipSection'
import { CtaSection } from './CtaSection'

/**
 * HomePage — 网站介绍首页
 * 组合所有首页区块：Hero、功能、数据统计、VIP 对比、CTA
 * 不调用任何真实 API，所有数据为静态模拟
 */
function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <VipSection />
      <CtaSection />
    </main>
  )
}

export { HomePage }
