'use client';

import { Button } from '@/components/ui/button';
import { Menu, X, MapPin, Phone, Mail } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_NAVIGATION = {
  logo: 'AutoRent Pro',
  homeText: 'Accueil',
  homeHref: '/',
  fleetText: 'Notre Flotte',
  fleetHref: '#flotte',
  servicesText: 'Services',
  servicesHref: '/services',
  aboutText: 'À Propos',
  aboutHref: '/about',
  contactText: 'Contact',
  contactHref: '/contact',
  ctaText: 'Réserver Maintenant',
  ctaHref: '/reservation',
  phone: '+33 1 23 45 67 89',
  email: 'contact@autorentpro.fr',
  address: 'Paris, France',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <section
      id="navigation"
      className="bg-background text-foreground border-b border-border sticky top-0 z-50"
    >
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="hidden lg:flex items-center justify-between py-2 text-sm text-muted-foreground border-b border-border">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span data-editable="address">{config.address}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span data-editable="phone">{config.phone}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span data-editable="email">{config.email}</span>
            </div>
          </div>
          <div className="text-foreground font-medium">Location de voitures premium</div>
        </div>

        {/* Main Navigation */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => navigate(config.homeHref)}
              className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors"
            >
              <span data-editable="logo">{config.logo}</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => navigate(config.homeHref)}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              <span data-editable="homeText">{config.homeText}</span>
            </button>
            <button
              onClick={() => navigate(config.fleetHref)}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              <span data-editable="fleetText">{config.fleetText}</span>
            </button>
            <button
              onClick={() => navigate(config.servicesHref)}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              <span data-editable="servicesText">{config.servicesText}</span>
            </button>
            <button
              onClick={() => navigate(config.aboutHref)}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              <span data-editable="aboutText">{config.aboutText}</span>
            </button>
            <button
              onClick={() => navigate(config.contactHref)}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              <span data-editable="contactText">{config.contactText}</span>
            </button>
          </nav>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => navigate(config.ctaHref)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 hidden sm:inline-flex"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => {
                  navigate(config.homeHref);
                  setIsMenuOpen(false);
                }}
                className="text-left text-foreground hover:text-primary transition-colors font-medium py-2"
              >
                <span data-editable="homeText">{config.homeText}</span>
              </button>
              <button
                onClick={() => {
                  navigate(config.fleetHref);
                  setIsMenuOpen(false);
                }}
                className="text-left text-foreground hover:text-primary transition-colors font-medium py-2"
              >
                <span data-editable="fleetText">{config.fleetText}</span>
              </button>
              <button
                onClick={() => {
                  navigate(config.servicesHref);
                  setIsMenuOpen(false);
                }}
                className="text-left text-foreground hover:text-primary transition-colors font-medium py-2"
              >
                <span data-editable="servicesText">{config.servicesText}</span>
              </button>
              <button
                onClick={() => {
                  navigate(config.aboutHref);
                  setIsMenuOpen(false);
                }}
                className="text-left text-foreground hover:text-primary transition-colors font-medium py-2"
              >
                <span data-editable="aboutText">{config.aboutText}</span>
              </button>
              <button
                onClick={() => {
                  navigate(config.contactHref);
                  setIsMenuOpen(false);
                }}
                className="text-left text-foreground hover:text-primary transition-colors font-medium py-2"
              >
                <span data-editable="contactText">{config.contactText}</span>
              </button>
              <Button
                onClick={() => {
                  navigate(config.ctaHref);
                  setIsMenuOpen(false);
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90 w-full mt-4"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </section>
  );
}

export { DEFAULT_NAVIGATION };
