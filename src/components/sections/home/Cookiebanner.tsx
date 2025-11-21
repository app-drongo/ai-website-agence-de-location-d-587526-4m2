'use client';

import { Button } from '@/components/ui/button';
import { X, Cookie, Shield, Settings } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_COOKIEBANNER = {
  title: 'We Value Your Privacy',
  description:
    'We use cookies to enhance your car rental experience, analyze site traffic, and provide personalized offers. Your privacy matters to us.',
  acceptText: 'Accept All',
  rejectText: 'Reject All',
  settingsText: 'Cookie Settings',
  privacyHref: '/privacy',
  settingsHref: '/cookie-settings',
  essentialText: 'Essential cookies are required for basic site functionality.',
  analyticsText: 'Analytics cookies help us improve our services.',
  marketingText: 'Marketing cookies enable personalized travel offers.',
} as const;

type CookieBannerProps = Partial<typeof DEFAULT_COOKIEBANNER>;

export default function Cookiebanner(props: CookieBannerProps) {
  const config = { ...DEFAULT_COOKIEBANNER, ...props };
  const navigate = useSmartNavigation();

  return (
    <section
      id="cookiebanner"
      className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border shadow-lg"
    >
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className="flex-shrink-0 mt-1">
              <Cookie className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                <span data-editable="title">{config.title}</span>
              </h3>
              <p className="text-sm text-muted-foreground mb-4 lg:mb-0">
                <span data-editable="description">{config.description}</span>
              </p>
              <div className="hidden lg:block mt-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Shield className="h-3 w-3 text-primary" />
                    <span data-editable="essentialText">{config.essentialText}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Settings className="h-3 w-3 text-primary" />
                    <span data-editable="analyticsText">{config.analyticsText}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Cookie className="h-3 w-3 text-primary" />
                    <span data-editable="marketingText">{config.marketingText}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 lg:flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate(config.settingsHref)}
              className="order-3 sm:order-1"
            >
              <Settings className="h-4 w-4 mr-2" />
              <span data-editable="settingsText">{config.settingsText}</span>
            </Button>

            <Button variant="outline" size="sm" className="order-2 sm:order-2">
              <X className="h-4 w-4 mr-2" />
              <span data-editable="rejectText">{config.rejectText}</span>
            </Button>

            <Button
              size="sm"
              className="order-1 sm:order-3 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Cookie className="h-4 w-4 mr-2" />
              <span data-editable="acceptText">{config.acceptText}</span>
            </Button>
          </div>
        </div>

        <div className="lg:hidden mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-3 w-3 text-primary" />
              <span data-editable="essentialText">{config.essentialText}</span>
            </div>
            <div className="flex items-center gap-2">
              <Settings className="h-3 w-3 text-primary" />
              <span data-editable="analyticsText">{config.analyticsText}</span>
            </div>
            <div className="flex items-center gap-2">
              <Cookie className="h-3 w-3 text-primary" />
              <span data-editable="marketingText">{config.marketingText}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { DEFAULT_COOKIEBANNER };
