import PricingHero from '@/components/sections/pricing/PricingHero'
import PricingTiers from '@/components/sections/pricing/PricingTiers'
import PricingFAQ from '@/components/sections/pricing/PricingFAQ'

export default function PricingPage() {
  return (
    <>
      <section id="pricing-hero">
        <PricingHero />
      </section>
      <section id="pricing-tiers">
        <PricingTiers />
      </section>
      <section id="pricing-faq">
        <PricingFAQ />
      </section>
    </>
  )
}