import { useEffect, useCallback } from 'react';

interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  timestamp: number;
  page: string;
  userAgent: string;
}

class Analytics {
  private static instance: Analytics;
  private events: AnalyticsEvent[] = [];
  private sessionId: string;
  private userId: string | null = null;

  private constructor() {
    this.sessionId = this.generateSessionId();
    this.loadUserId();
    this.setupBeforeUnload();
  }

  static getInstance(): Analytics {
    if (!Analytics.instance) {
      Analytics.instance = new Analytics();
    }
    return Analytics.instance;
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private loadUserId(): void {
    let userId = localStorage.getItem('ziyon_user_id');
    if (!userId) {
      userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('ziyon_user_id', userId);
    }
    this.userId = userId;
  }

  private setupBeforeUnload(): void {
    window.addEventListener('beforeunload', () => {
      this.flush();
    });
  }

  track(eventName: string, properties?: Record<string, any>): void {
    const event: AnalyticsEvent = {
      name: eventName,
      properties: {
        ...properties,
        userId: this.userId,
        sessionId: this.sessionId,
      },
      timestamp: Date.now(),
      page: window.location.pathname + window.location.search,
      userAgent: navigator.userAgent,
    };

    this.events.push(event);

    // Store in localStorage for persistence
    try {
      const storedEvents = JSON.parse(localStorage.getItem('ziyon_analytics') || '[]');
      storedEvents.push(event);
      // Keep only last 100 events
      if (storedEvents.length > 100) {
        storedEvents.shift();
      }
      localStorage.setItem('ziyon_analytics', JSON.stringify(storedEvents));
    } catch (error) {
      console.error('Failed to store analytics event:', error);
    }

    // Auto-flush every 10 events
    if (this.events.length >= 10) {
      this.flush();
    }
  }

  pageView(page: string, properties?: Record<string, any>): void {
    this.track('page_view', { page, ...properties });
  }

  buttonClick(buttonName: string, properties?: Record<string, any>): void {
    this.track('button_click', { buttonName, ...properties });
  }

  formSubmit(formName: string, properties?: Record<string, any>): void {
    this.track('form_submit', { formName, ...properties });
  }

  linkClick(url: string, properties?: Record<string, any>): void {
    this.track('link_click', { url, ...properties });
  }

  async flush(): Promise<void> {
    if (this.events.length === 0) return;

    const eventsToSend = [...this.events];
    this.events = [];

    try {
      // Send to backend - using beacon API for reliability
      const data = JSON.stringify({
        events: eventsToSend,
        sessionId: this.sessionId,
        userId: this.userId,
      });

      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/analytics', data);
      } else {
        // Fallback to fetch
        await fetch('/api/analytics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: data,
          keepalive: true,
        });
      }
    } catch (error) {
      console.error('Failed to send analytics:', error);
      // Re-add events back to queue on failure
      this.events.unshift(...eventsToSend);
    }
  }

  getStoredEvents(): AnalyticsEvent[] {
    try {
      return JSON.parse(localStorage.getItem('ziyon_analytics') || '[]');
    } catch {
      return [];
    }
  }

  clearStoredEvents(): void {
    localStorage.removeItem('ziyon_analytics');
  }
}

export function useAnalytics() {
  const analytics = Analytics.getInstance();

  const trackEvent = useCallback((eventName: string, properties?: Record<string, any>) => {
    analytics.track(eventName, properties);
  }, [analytics]);

  const trackPageView = useCallback((page: string, properties?: Record<string, any>) => {
    analytics.pageView(page, properties);
  }, [analytics]);

  const trackButtonClick = useCallback((buttonName: string, properties?: Record<string, any>) => {
    analytics.buttonClick(buttonName, properties);
  }, [analytics]);

  const trackFormSubmit = useCallback((formName: string, properties?: Record<string, any>) => {
    analytics.formSubmit(formName, properties);
  }, [analytics]);

  const trackLinkClick = useCallback((url: string, properties?: Record<string, any>) => {
    analytics.linkClick(url, properties);
  }, [analytics]);

  return {
    trackEvent,
    trackPageView,
    trackButtonClick,
    trackFormSubmit,
    trackLinkClick,
  };
}

// Hook to automatically track page views
export function usePageTracking(pageName: string) {
  const { trackPageView } = useAnalytics();

  useEffect(() => {
    trackPageView(pageName);
  }, [pageName, trackPageView]);
}
