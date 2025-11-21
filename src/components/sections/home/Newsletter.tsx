'use client';

import { Button } from '@/components/ui/button';
import { Mail, MapPin, Car } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NEWSLETTER = {
  title: 'Stay Updated on Travel Deals',
  subtitle: 'Get exclusive car rental offers and travel tips delivered to your inbox',
  description:
    'Join thousands of travelers who save money with our weekly newsletter featuring special discounts, new destinations, and insider travel advice.',
  emailPlaceholder: 'Enter your email address',
  ctaText: 'Subscribe Now',
  ctaHref: '/subscribe',
  privacyText: 'We respect your privacy. Unsubscribe at any time.',
  benefitOne: 'Exclusive rental discounts up to 30% off',
  benefitTwo: 'Early access to new vehicle models',
  benefitThree: 'Curated travel destination guides',
} as const;

type NewsletterProps = Partial<typeof DEFAULT_NEWSLETTER>;

export default function Newsletter(props: NewsletterProps) {
  const config = { ...DEFAULT_NEWSLETTER, ...props };
  const navigate = useSmartNavigation();

  return (
    <section id="newsletter" className="bg-primary text-primary-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-primary-foreground/10 p-4 rounded-full">
              <Mail className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl mb-6 text-primary-foreground/90">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="text-center">
            <div className="bg-primary-foreground/10 p-3 rounded-full w-fit mx-auto mb-4">
              <Car className="h-6 w-6 text-primary-foreground" />
            </div>
            <p className="text-primary-foreground/90">
              <span data-editable="benefitOne">{config.benefitOne}</span>
            </p>
          </div>
          <div className="text-center">
            <div className="bg-primary-foreground/10 p-3 rounded-full w-fit mx-auto mb-4">
              <MapPin className="h-6 w-6 text-primary-foreground" />
            </div>
            <p className="text-primary-foreground/90">
              <span data-editable="benefitTwo">{config.benefitTwo}</span>
            </p>
          </div>
          <div className="text-center">
            <div className="bg-primary-foreground/10 p-3 rounded-full w-fit mx-auto mb-4">
              <Mail className="h-6 w-6 text-primary-foreground" />
            </div>
            <p className="text-primary-foreground/90">
              <span data-editable="benefitThree">{config.benefitThree}</span>
            </p>
          </div>
        </div>

        <div className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <input
              type="email"
              placeholder={config.emailPlaceholder}
              className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground text-foreground border-0 focus:outline-none focus:ring-2 focus:ring-primary-foreground/20"
            />
            <Button
              onClick={() => navigate(config.ctaHref)}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-3 font-semibold"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
          <p className="text-sm text-primary-foreground/70 text-center">
            <span data-editable="privacyText">{config.privacyText}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export { DEFAULT_NEWSLETTER };
