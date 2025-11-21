'use client';

import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'DriveAway Rentals',
  tagline: 'Your Journey Starts Here',
  description:
    'Premium car rental services with a fleet of modern vehicles for all your travel needs.',
  address: '123 Travel Avenue, City Center, TC 12345',
  phone: '+1 (555) 123-4567',
  email: 'info@driveaway.com',
  quickLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Fleet', href: '/fleet' },
    { label: 'Locations', href: '/locations' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: 'Economy Cars', href: '/fleet/economy' },
    { label: 'Luxury Vehicles', href: '/fleet/luxury' },
    { label: 'SUVs & Trucks', href: '/fleet/suv' },
    { label: 'Long-term Rentals', href: '/services/long-term' },
  ],
  support: [
    { label: 'Help Center', href: '/help' },
    { label: 'Booking Support', href: '/support' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
  ],
  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com/driveaway', icon: Facebook },
    { platform: 'Twitter', href: 'https://twitter.com/driveaway', icon: Twitter },
    { platform: 'Instagram', href: 'https://instagram.com/driveaway', icon: Instagram },
    { platform: 'LinkedIn', href: 'https://linkedin.com/company/driveaway', icon: Linkedin },
  ],
  copyrightText: '© 2024 DriveAway Rentals. All rights reserved.',
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest deals and travel tips delivered to your inbox.',
  newsletterPlaceholder: 'Enter your email',
  subscribeText: 'Subscribe',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  return (
    <footer id="footer" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">
              <span data-editable="companyName">{config.companyName}</span>
            </h3>
            <p className="text-lg font-medium mb-4">
              <span data-editable="tagline">{config.tagline}</span>
            </p>
            <p className="text-primary-foreground/80 mb-6 leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">
                  <span data-editable="address">{config.address}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">
                  <span data-editable="phone">{config.phone}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">
                  <span data-editable="email">{config.email}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {config.quickLinks.map((link, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-transparent justify-start"
                    onClick={() => navigate(link.href)}
                  >
                    <span data-editable={`quickLinks.${index}.label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {config.services.map((service, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-transparent justify-start"
                    onClick={() => navigate(service.href)}
                  >
                    <span data-editable={`services.${index}.label`}>{service.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Support */}
          <div>
            <h4 className="text-lg font-semibold mb-6">
              <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
            </h4>
            <p className="text-primary-foreground/80 mb-4 text-sm">
              <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
            </p>

            <div className="flex gap-2 mb-8">
              <input
                type="email"
                placeholder={config.newsletterPlaceholder}
                className="flex-1 px-3 py-2 text-sm bg-primary-foreground/10 border border-primary-foreground/20 rounded-md text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
              />
              <Button variant="secondary" size="sm" className="px-4">
                <span data-editable="subscribeText">{config.subscribeText}</span>
              </Button>
            </div>

            <h5 className="text-base font-medium mb-4">Support</h5>
            <ul className="space-y-2">
              {config.support.map((item, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-sm text-primary-foreground/80 hover:text-primary-foreground hover:bg-transparent justify-start"
                    onClick={() => navigate(item.href)}
                  >
                    <span data-editable={`support.${index}.label`}>{item.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-primary-foreground/80">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {config.socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <Button
                    key={index}
                    variant="ghost"
                    size="sm"
                    className="w-10 h-10 p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
                    onClick={() => navigate(social.href)}
                  >
                    <IconComponent className="w-5 h-5" />
                    <span className="sr-only">{social.platform}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { DEFAULT_FOOTER };
