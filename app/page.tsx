import AboutSection from '@/components/AboutSection'
import CtaSection from '@/components/CtaSection'
import FinanceSection from '@/components/FinanceSection'
import ImpactSection from '@/components/ImpactSection'
import HeroSection from '@/components/HeroSection'
import MotionProvider from '@/components/MotionProvider'
import PartnersSection from '@/components/PartnersSection'
import ProcessingSection from '@/components/ProcessingSection'
import ReelsSection from '@/components/ReelsSection'
import ServicesSection from '@/components/ServicesSection'
import StatsBar from '@/components/StatsBar'
import TechnologySection from '@/components/TechnologySection'
import TheFooter from '@/components/TheFooter'
import TheHeader from '@/components/TheHeader'
import TheTopBar from '@/components/TheTopBar'

export default function HomePage() {
  return (
    <MotionProvider>
      <TheTopBar />
      <TheHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <StatsBar />
        <ServicesSection />
        <ProcessingSection />
        <TechnologySection />
        <FinanceSection />
        <ImpactSection />
        <ReelsSection />
        <PartnersSection />
        <CtaSection />
      </main>
      <TheFooter />
    </MotionProvider>
  )
}
