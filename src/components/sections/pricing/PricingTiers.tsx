'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, X, Zap, Crown, Rocket } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING_TIERS = {
  sectionTitle: 'Choose Your Plan',
  sectionSubtitle: 'Start with our free tier and upgrade as your farm grows',
  tiers: [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for small farms getting started with AI monitoring',
      price: '$0',
      period: 'forever',
      icon: 'Zap',
      popular: false,
      ctaText: 'Get Started Free',
      ctaHref: '/signup?plan=starter',
      features: [
        { name: 'Up to 5 acres monitoring', included: true },
        { name: 'Basic crop health alerts', included: true },
        { name: 'Weather integration', included: true },
        { name: 'Mobile app access', included: true },
        { name: 'Email support', included: true },
        { name: 'Advanced analytics', included: false },
        { name: 'Custom integrations', included: false },
        { name: 'Priority support', included: false }
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Advanced AI features for growing agricultural operations',
      price: '$99',
      period: 'per month',
      icon: 'Crown',
      popular: true,
      ctaText: 'Start Free Trial',
      ctaHref: '/signup?plan=professional',
      features: [
        { name: 'Up to 100 acres monitoring', included: true },
        { name: 'Advanced crop health alerts', included: true },
        { name: 'Weather & soil integration', included: true },
        { name: 'Mobile & web app access', included: true },
        { name: 'Priority email support', included: true },
        { name: 'Advanced analytics & reports', included: true },
        { name: 'API access', included: true },
        { name: 'Custom integrations', included: false }
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Complete AI-powered solution for large-scale farming operations',
      price: '$299',
      period: 'per month',
      icon: 'Rocket',
      popular: false,
      ctaText: 'Contact Sales',
      ctaHref: '/contact?plan=enterprise',
      features: [
        { name: 'Unlimited acres monitoring', included: true },
        { name: 'AI-powered predictive analytics', included: true },
        { name: 'Complete environmental monitoring', included: true },
        { name: 'Multi-platform access', included: true },
        { name: '24/7 phone & email support', included: true },
        { name: 'Custom analytics & reports', included: true },
        { name: 'Full API access', included: true },
        { name: 'Custom integrations & training', included: true }
      ]
    }
  ]
} as const;

type PricingTiersProps = Partial<typeof DEFAULT_PRICING_TIERS>;

export default function PricingTiers(props: PricingTiersProps) {
  const config = { ...DEFAULT_PRICING_TIERS, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const iconMap = {
      Zap: Zap,
      Crown: Crown,
      Rocket: Rocket,
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Zap;
    return <IconComponent className="h-6 w-6" />;
  };

  const handleCtaClick = (href: string) => {
    navigate(href);
  };

  return (
    <section id="pricing-tiers" className="bg-muted/30 text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3 max-w-7xl mx-auto">
          {config.tiers.map((tier, idx) => (
            <Card
              key={tier.id}
              className={`relative bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 ${
                tier.popular ? 'ring-2 ring-primary shadow-lg scale-105' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    {getIcon(tier.icon)}
                  </div>
                </div>

                {/* Plan Name */}
                <h3 className="text-2xl font-bold mb-2">
                  <span data-editable={`tiers[${idx}].name`}>{tier.name}</span>
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-6">
                  <span data-editable={`tiers[${idx}].description`}>{tier.description}</span>
                </p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold">
                      <span data-editable={`tiers[${idx}].price`}>{tier.price}</span>
                    </span>
                    <span className="text-muted-foreground ml-2">
                      <span data-editable={`tiers[${idx}].period`}>/{tier.period}</span>
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  size="lg"
                  className={`w-full ${
                    tier.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                  onClick={() => handleCtaClick(tier.ctaHref)}
                  data-editable-href={`tiers[${idx}].ctaHref`}
                  data-href={tier.ctaHref}
                >
                  <span data-editable={`tiers[${idx}].ctaText`}>{tier.ctaText}</span>
                </Button>
              </CardHeader>

              <CardContent>
                {/* Features List */}
                <ul className="space-y-4">
                  {tier.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center">
                      {feature.included ? (
                        <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground mr-3 flex-shrink-0" />
                      )}
                      <span
                        className={feature.included ? 'text-foreground' : 'text-muted-foreground'}
                        data-editable={`tiers[${idx}].features[${featureIdx}].name`}
                      >
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground">
            All plans include free updates and can be cancelled anytime. Need a custom solution?{' '}
            <a href="/contact" className="text-primary hover:underline">
              Contact our sales team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}