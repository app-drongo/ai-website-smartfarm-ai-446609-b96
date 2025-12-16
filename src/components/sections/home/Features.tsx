'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, Droplets, Thermometer, BarChart3, Leaf, Shield, Zap, Eye } from 'lucide-react';

const DEFAULT_FEATURES = {
  sectionTitle: 'Intelligent Farming Features',
  sectionSubtitle: 'Comprehensive AI solutions for every aspect of your agricultural operation',
  features: [
    {
      id: 'ai-crop-monitoring',
      title: 'AI-Powered Crop Monitoring',
      description:
        'Advanced computer vision and machine learning algorithms continuously monitor crop health, growth patterns, and detect early signs of disease or pest infestations.',
      icon: 'Eye',
      category: 'Monitoring',
      benefits: ['24/7 surveillance', 'Early disease detection', 'Yield prediction'],
    },
    {
      id: 'smart-irrigation',
      title: 'Smart Irrigation System',
      description:
        'Intelligent water management system that optimizes irrigation schedules based on soil moisture, weather forecasts, and crop water requirements.',
      icon: 'Droplets',
      category: 'Water Management',
      benefits: ['30% water savings', 'Automated scheduling', 'Soil moisture tracking'],
    },
    {
      id: 'climate-control',
      title: 'Precision Climate Control',
      description:
        'AI-driven environmental control system that maintains optimal temperature, humidity, and ventilation for maximum crop productivity.',
      icon: 'Thermometer',
      category: 'Environment',
      benefits: ['Optimal growing conditions', 'Energy efficiency', 'Weather adaptation'],
    },
    {
      id: 'predictive-analytics',
      title: 'Predictive Analytics Dashboard',
      description:
        'Comprehensive data analytics platform that provides actionable insights, yield forecasts, and optimization recommendations for your farming operations.',
      icon: 'BarChart3',
      category: 'Analytics',
      benefits: ['Data-driven decisions', 'Yield optimization', 'Cost reduction'],
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  const getIcon = (iconName: string) => {
    const iconMap = {
      Eye: Eye,
      Droplets: Droplets,
      Thermometer: Thermometer,
      BarChart3: BarChart3,
      Brain: Brain,
      Leaf: Leaf,
      Shield: Shield,
      Zap: Zap,
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Brain;
    return <IconComponent className="h-8 w-8 text-primary" />;
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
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

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon and Category */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].category`}>{feature.category}</span>
                  </Badge>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>

                {/* Benefits */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm uppercase tracking-wide text-primary mb-3">
                    Key Benefits
                  </h4>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, benefitIdx) => (
                      <li key={benefitIdx} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0" />
                        <span data-editable={`features[${idx}].benefits[${benefitIdx}]`}>
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16 p-8 bg-muted text-muted-foreground rounded-lg">
          <div className="flex items-center justify-center mb-4">
            <Brain className="h-6 w-6 text-primary mr-2" />
            <Leaf className="h-6 w-6 text-primary mr-2" />
            <Zap className="h-6 w-6 text-primary" />
          </div>
          <p className="text-lg font-medium">
            Transform your agricultural operations with cutting-edge AI technology
          </p>
          <p className="text-sm mt-2 opacity-80">
            Join thousands of farmers already maximizing their yields with intelligent farming
            solutions
          </p>
        </div>
      </div>
    </section>
  );
}
