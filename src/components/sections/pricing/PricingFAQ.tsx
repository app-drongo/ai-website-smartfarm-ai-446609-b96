'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const DEFAULT_PRICING_FAQ = {
  sectionTitle: 'Frequently Asked Questions',
  sectionSubtitle: 'Everything you need to know about our pricing and plans',
  faqs: [
    {
      id: 'trial',
      question: 'Do you offer a free trial?',
      answer: 'Yes! All plans come with a 14-day free trial. You can explore all features without providing a credit card. After the trial, you can choose to upgrade to a paid plan or continue with our limited free tier.'
    },
    {
      id: 'cancel',
      question: 'Can I cancel my subscription anytime?',
      answer: 'Absolutely. You can cancel your subscription at any time from your account settings. There are no cancellation fees or long-term contracts. Your access will continue until the end of your current billing period.'
    },
    {
      id: 'upgrade',
      question: 'Can I upgrade or downgrade my plan?',
      answer: 'Yes, you can change your plan at any time. When upgrading, you\'ll be charged the prorated difference immediately. When downgrading, the change will take effect at your next billing cycle, and you\'ll receive account credit for the difference.'
    },
    {
      id: 'enterprise',
      question: 'What\'s included in the Enterprise plan?',
      answer: 'Our Enterprise plan includes unlimited monitoring, dedicated account management, custom integrations, white-label options, advanced analytics, priority support, and custom training. Pricing is based on your specific needs and farm size.'
    },
    {
      id: 'support',
      question: 'What kind of support do you provide?',
      answer: 'Starter plans include email support with 24-hour response time. Professional plans get priority email and chat support. Enterprise customers have access to phone support and a dedicated account manager.'
    },
    {
      id: 'data',
      question: 'What happens to my data if I cancel?',
      answer: 'Your data remains accessible for 30 days after cancellation. You can export all your historical data, reports, and analytics during this period. After 30 days, data is permanently deleted from our servers for security.'
    },
    {
      id: 'payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for Enterprise customers. All payments are processed securely through our encrypted payment system.'
    },
    {
      id: 'refund',
      question: 'Do you offer refunds?',
      answer: 'Yes, we offer a 30-day money-back guarantee. If you\'re not satisfied with our service within the first 30 days, we\'ll provide a full refund, no questions asked.'
    }
  ]
} as const;

type PricingFAQProps = Partial<typeof DEFAULT_PRICING_FAQ>;

export default function PricingFAQ(props: PricingFAQProps) {
  const config = { ...DEFAULT_PRICING_FAQ, ...props };

  return (
    <section id="pricing-faq" className="bg-background text-foreground py-20">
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

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {config.faqs.map((faq, idx) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="bg-card text-card-foreground border border-border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="text-lg font-semibold" data-editable={`faqs[${idx}].question`}>
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <p className="text-muted-foreground leading-relaxed" data-editable={`faqs[${idx}].answer`}>
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help.
          </p>
          <a
            href="/contact"
            className="text-primary hover:text-primary/80 font-medium underline underline-offset-4"
          >
            Contact our support team
          </a>
        </div>
      </div>
    </section>
  );
}