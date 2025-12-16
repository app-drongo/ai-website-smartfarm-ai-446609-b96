'use client';

import { Badge } from '@/components/ui/badge';
import { CheckCircle } from 'lucide-react';

const DEFAULT_PRICING_HERO = {
  title: 'Simple, Transparent Pricing',
  subtitle: 'Choose the perfect plan for your farming operation. Scale up or down as your needs change.',
  description: 'All plans include our core AI monitoring features, 24/7 support, and regular updates. No hidden fees, no long-term contracts.',
  trustBadge: '30-Day Money-Back Guarantee',
  benefits: [
    'Cancel anytime',
    'No setup fees',
    'Free migration support',
    '99.9% uptime guarantee'
  ]
} as const;

type PricingHeroProps = Partial<typeof DEFAULT_PRICING_HERO>;

export default function PricingHero(props: PricingHeroProps) {
  const config = { ...DEFAULT_PRICING_HERO, ...props };

  return (
    <section id="pricing-hero" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Trust Badge */}
          <div className="flex justify-center mb-8">
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 px-4 py-2"
            >
              <span data-editable="trustBadge">{config.trustBadge}</span>
            </Badge>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          <p className="text-base text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* Benefits Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {config.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center justify-center text-sm">
                <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                <span data-editable={`benefits[${idx}]`} className="text-muted-foreground">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}