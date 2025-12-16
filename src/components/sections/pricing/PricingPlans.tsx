'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, X, Zap, TrendingUp, Building } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING_PLANS = {
  sectionTitle: 'Choose Your Plan',
  sectionSubtitle: 'Start with our Starter plan and upgrade as your farm grows',
  plans: [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for small farms and individual growers',
      price: '$49',
      period: 'per month',
      icon: 'Zap',
      popular: false,
      ctaText: 'Start Free Trial',
      ctaHref: '/signup?plan=starter',
      features: [
        { name: 'Up to 10 acres monitoring', included: true },
        { name: 'Basic crop health analysis', included: true },
        { name: 'Weather integration', included: true },
        { name: 'Email support', included: true },
        { name: 'Mobile app access', included: true },
        { name: 'Advanced analytics', included: false },
        { name: 'Custom integrations', included: false },
        { name: 'Priority support', included: false }
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Ideal for medium-sized commercial operations',
      price: '$149',
      period: 'per month',
      icon: 'TrendingUp',
      popular: true,
      ctaText: 'Start Free Trial',
      ctaHref: '/signup?plan=professional',
      features: [
        { name: 'Up to 100 acres monitoring', included: true },
        { name: 'Advanced crop health analysis', included: true },
        { name: 'Weather integration', included: true },
        { name: 'Priority email & chat support', included: true },
        { name: 'Mobile app access', included: true },
        { name: 'Advanced analytics & reporting', included: true },
        { name: 'API access', included: true },
        { name: 'Custom integrations', included: false }
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'For large farms and agricultural enterprises',
      price: 'Custom',
      period: 'pricing',
      icon: 'Building',
      popular: false,
      ctaText: 'Contact Sales',
      ctaHref: '/contact?plan=enterprise',
      features: [
        { name: 'Unlimited acres monitoring', included: true },
        { name: 'AI-powered predictive analytics', included: true },
        { name: 'Custom weather modeling', included: true },
        { name: 'Dedicated account manager', included: true },
        { name: 'White-label mobile app', included: true },
        { name: 'Advanced analytics & reporting', included: true },
        { name: 'Full API access', included: true },
        { name: 'Custom integrations & training', included: true }
      ]
    }
  ]
} as const;

type PricingPlansProps = Partial<typeof DEFAULT_PRICING_PLANS>;

export default function PricingPlans(props: PricingPlansProps) {
  const config = { ...DEFAULT_PRICING_PLANS, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const iconMap = {
      Zap: Zap,
      TrendingUp: TrendingUp,
      Building: Building,
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Zap;
    return <IconComponent className="h-6 w-6" />;
  };

  const handlePlanSelect = (href: string) => {
    navigate(href);
  };

  return (
    <section id="pricing-plans" className="bg-muted/30 text-foreground py-20">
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
          {config.plans.map((plan, idx) => (
            <Card
              key={plan.id}
              className={`relative bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-primary scale-105' : ''
              }`}
            >
              {plan.popular && (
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
                    {getIcon(plan.icon)}
                  </div>
                </div>

                {/* Plan Name */}
                <h3 className="text-2xl font-bold mb-2">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-6">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold">
                      <span data-editable={`plans[${idx}].price`}>{plan.price}</span>
                    </span>
                    {plan.price !== 'Custom' && (
                      <span className="text-muted-foreground ml-2">
                        <span data-editable={`plans[${idx}].period`}>/{plan.period}</span>
                      </span>
                    )}
                  </div>
                  {plan.price === 'Custom' && (
                    <p className="text-sm text-muted-foreground mt-2">
                      <span data-editable={`plans[${idx}].period`}>{plan.period}</span>
                    </p>
                  )}
                </div>

                {/* CTA Button */}
                <Button
                  size="lg"
                  className={`w-full ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                  onClick={() => handlePlanSelect(plan.ctaHref)}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                </Button>
              </CardHeader>

              <CardContent>
                {/* Features List */}
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center">
                      {feature.included ? (
                        <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground mr-3 flex-shrink-0" />
                      )}
                      <span
                        className={`text-sm ${
                          feature.included ? 'text-foreground' : 'text-muted-foreground'
                        }`}
                        data-editable={`plans[${idx}].features[${featureIdx}].name`}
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
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            All plans include a 14-day free trial. No credit card required to start.
          </p>
        </div>
      </div>
    </section>
  );
}