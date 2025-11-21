'use client';

import { Button } from '@/components/ui/button';
import { Car, MapPin, Clock } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CTA = {
  title: 'Ready to Start Your Journey?',
  subtitle: 'Book Your Perfect Rental Car Today',
  description:
    'Join thousands of satisfied customers who trust us for their travel needs. Premium vehicles, competitive rates, and exceptional service await you.',
  primaryCtaText: 'Book Now',
  primaryCtaHref: '/booking',
  secondaryCtaText: 'View Fleet',
  secondaryCtaHref: '/fleet',
  feature1: '24/7 Support',
  feature2: 'Free Cancellation',
  feature3: 'Instant Confirmation',
  backgroundImage:
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();

  return (
    <section
      id="cta"
      className="relative bg-primary text-primary-foreground py-20 lg:py-32 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${config.backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-primary/80" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>

          <p className="text-xl md:text-2xl font-semibold mb-6 text-primary-foreground/90">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          <p className="text-lg mb-12 max-w-2xl mx-auto text-primary-foreground/80">
            <span data-editable="description">{config.description}</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 px-8 py-4 text-lg font-semibold"
              onClick={() => navigate(config.primaryCtaHref)}
            >
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold"
              onClick={() => navigate(config.secondaryCtaHref)}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center">
              <Clock className="w-8 h-8 mb-3 text-primary-foreground/90" />
              <span className="text-lg font-medium" data-editable="feature1">
                {config.feature1}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <Car className="w-8 h-8 mb-3 text-primary-foreground/90" />
              <span className="text-lg font-medium" data-editable="feature2">
                {config.feature2}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <MapPin className="w-8 h-8 mb-3 text-primary-foreground/90" />
              <span className="text-lg font-medium" data-editable="feature3">
                {config.feature3}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { DEFAULT_CTA };
