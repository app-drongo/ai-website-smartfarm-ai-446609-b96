import PricingHero from '@/components/sections/pricing/PricingHero'
import PricingPlans from '@/components/sections/pricing/PricingPlans'
import PricingFAQ from '@/components/sections/pricing/PricingFAQ'

export default function PricingPage() {
  return (
    <>
      <section id="pricing-hero">
        <PricingHero />
      </section>
      <section id="pricing-plans">
        <PricingPlans />
      </section>
      <section id="pricing-faq">
        <PricingFAQ />
      </section>
    </>
  )
}