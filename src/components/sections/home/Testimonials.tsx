'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  sectionTitle: 'What Our Customers Say',
  sectionSubtitle: 'Join thousands of farmers who have transformed their operations with SmartFarm AI',
  testimonials: [
    {
      id: 'sarah-johnson',
      name: 'Sarah Johnson',
      title: 'Farm Owner',
      company: 'Green Valley Farms',
      location: 'California, USA',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      review: 'SmartFarm AI has completely revolutionized how we manage our 200-acre farm. The AI-powered crop monitoring caught a pest infestation 2 weeks before we would have noticed it ourselves, saving us thousands in potential crop loss. The ROI has been incredible.',
      metrics: {
        label: 'Increased Yield',
        value: '35%'
      }
    },
    {
      id: 'michael-chen',
      name: 'Michael Chen',
      title: 'Agricultural Manager',
      company: 'Sunrise Agriculture Co.',
      location: 'Texas, USA',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      review: 'The predictive analytics are game-changing. We\'ve reduced water usage by 40% while actually improving crop quality. The platform pays for itself within the first season. Customer support is also exceptional - they really understand farming.',
      metrics: {
        label: 'Water Savings',
        value: '40%'
      }
    },
    {
      id: 'maria-rodriguez',
      name: 'Maria Rodriguez',
      title: 'Organic Farm Director',
      company: 'EcoHarvest Organics',
      location: 'Oregon, USA',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      review: 'As an organic farm, precision is everything. SmartFarm AI helps us maintain our certification standards while maximizing yields. The soil health monitoring and weather integration have been invaluable for our sustainable practices.',
      metrics: {
        label: 'Cost Reduction',
        value: '28%'
      }
    }
  ],
  trustIndicators: {
    totalCustomers: '2,500+',
    averageRating: '4.9',
    totalReviews: '1,200+'
  }
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-muted/30 text-foreground py-20">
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

        {/* Trust Indicators */}
        <div className="flex justify-center items-center gap-8 mb-16 flex-wrap">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              <span data-editable="trustIndicators.totalCustomers">{config.trustIndicators.totalCustomers}</span>
            </div>
            <div className="text-sm text-muted-foreground">Happy Farmers</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <span className="text-2xl font-bold text-primary" data-editable="trustIndicators.averageRating">
                {config.trustIndicators.averageRating}
              </span>
              <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
            </div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              <span data-editable="trustIndicators.totalReviews">{config.trustIndicators.totalReviews}</span>
            </div>
            <div className="text-sm text-muted-foreground">Reviews</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={testimonial.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 relative"
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="absolute top-4 right-4 opacity-10">
                  <Quote className="h-8 w-8" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Review Text */}
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  <span data-editable={`testimonials[${idx}].review`}>
                    "{testimonial.review}"
                  </span>
                </blockquote>

                {/* Customer Info */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="rounded-full object-cover"
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">
                      <span data-editable={`testimonials[${idx}].name`}>{testimonial.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].title`}>{testimonial.title}</span>
                      {' at '}
                      <span data-editable={`testimonials[${idx}].company`}>{testimonial.company}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].location`}>{testimonial.location}</span>
                    </div>
                  </div>
                </div>

                {/* Metrics Badge */}
                <div className="mt-4 pt-4 border-t border-border">
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    <span data-editable={`testimonials[${idx}].metrics.value`}>{testimonial.metrics.value}</span>
                    {' '}
                    <span data-editable={`testimonials[${idx}].metrics.label`}>{testimonial.metrics.label}</span>
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to join thousands of successful farmers?
          </p>
          <a
            href="/signup"
            className="text-primary hover:underline font-medium text-lg"
          >
            Start Your Free Trial Today →
          </a>
        </div>
      </div>
    </section>
  );
}
