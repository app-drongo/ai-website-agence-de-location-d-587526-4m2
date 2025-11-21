'use client';

import { Button } from '@/components/ui/button';
import { MapPin, Star, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Découvrez le Monde avec Notre Flotte Premium',
  subtitle: 'Location de Voitures de Luxe',
  description:
    "Explorez chaque destination avec style et confort. Notre collection de véhicules premium vous offre la liberté de voyager selon vos envies, partout où l'aventure vous mène.",
  ctaText: 'Réserver Maintenant',
  ctaHref: '/reservation',
  secondaryCtaText: 'Voir la Flotte',
  secondaryCtaHref: '/flotte',
  backgroundImage:
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  feature1: '200+ Véhicules',
  feature2: 'Service 24/7',
  feature3: 'Assurance Incluse',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-background text-foreground overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${config.backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-primary/80"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
              <span data-editable="subtitle">{config.subtitle}</span>
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            <span data-editable="title">{config.title}</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-3 text-lg font-semibold"
              onClick={() => navigate(config.ctaHref)}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-3 text-lg font-semibold"
              onClick={() => navigate(config.secondaryCtaHref)}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4">
              <Users className="w-6 h-6 text-secondary" />
              <span className="text-primary-foreground font-medium">
                <span data-editable="feature1">{config.feature1}</span>
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4">
              <Star className="w-6 h-6 text-secondary" />
              <span className="text-primary-foreground font-medium">
                <span data-editable="feature2">{config.feature2}</span>
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 bg-background/10 backdrop-blur-sm rounded-lg p-4">
              <MapPin className="w-6 h-6 text-secondary" />
              <span className="text-primary-foreground font-medium">
                <span data-editable="feature3">{config.feature3}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}

export { DEFAULT_HERO };
