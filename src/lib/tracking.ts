import posthog from 'posthog-js';
import { toast } from 'sonner';

export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  // Always show the toast for the portfolio to prove integrations work visually
  toast('Interaction Captured', {
    description: `Tracked event: ${eventName}`,
    action: {
      label: 'PostHog',
      onClick: () => console.log('PostHog tracked:', eventName, properties),
    },
  });

  // Track to PostHog if configured
  if (import.meta.env.VITE_POSTHOG_KEY) {
    posthog.capture(eventName, properties);
  } else {
    console.log(`[PostHog Mock] ${eventName}`, properties);
  }
};
