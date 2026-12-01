import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ZiyonNavigation } from './components/ZiyonNavigation';
import { ZiyonFooter } from './components/ZiyonFooter';
import { HomePage } from './components/ZiyonHomePage';
import { ZiyonServicesPage } from './components/ZiyonServicesPage';
import { ZiyonInstitutePage } from './components/ZiyonInstitutePage';
import { ZiyonWhyUsPage } from './components/ZiyonWhyUsPage';
import { ZiyonAboutPage } from './components/ZiyonAboutPage';
import { ZiyonContactPage } from './components/ZiyonContactPage';
import { UXUIDesignDetail } from './components/services/UXUIDesignDetail';
import { DigitalMarketingDetail } from './components/services/DigitalMarketingDetail';
import { UXUIDesignCourseDetail } from './components/courses/UXUIDesignCourseDetail';
import { DigitalMarketingCourseDetail } from './components/courses/DigitalMarketingCourseDetail';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ScrollProgress } from './components/ScrollProgress';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { SplashScreen } from './components/SplashScreen';
import { Toaster } from './components/ui/sonner';
import { SEOHead } from './components/SEOHead';
import { SiteSearch } from './components/SiteSearch';
import { SkipToContent } from './components/useA11y';
import { usePageTracking } from './components/useAnalytics';

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    // Initialize page from URL parameter
    const params = new URLSearchParams(window.location.search);
    return params.get('page') || 'home';
  });
  const [showSplash, setShowSplash] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);

  // Track page views with analytics
  usePageTracking(currentPage);

  // Keyboard shortcut for search (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Update URL when page changes
  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    const url = new URL(window.location.href);
    url.searchParams.set('page', page);
    window.history.pushState({ page }, '', url.toString());
    window.scrollTo(0, 0);
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const params = new URLSearchParams(window.location.search);
      const page = params.get('page') || 'home';
      setCurrentPage(page);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  // Get page-specific SEO metadata
  const getPageMeta = (page: string) => {
    const meta: Record<string, { title: string; description: string; type?: string }> = {
      home: {
        title: 'Ziyon Studio - Professional UX/UI Design Studio & Institute',
        description: 'Transform your digital presence with expert UX/UI design services and comprehensive training programs. Ziyon Studio offers professional design solutions and world-class education.',
      },
      services: {
        title: 'Design Services - Ziyon Studio',
        description: 'Explore our comprehensive design services including UX/UI Design, Web Design, Brand Identity, Mobile App Design, and Digital Marketing.',
      },
      institute: {
        title: 'Design Institute - Learn UX/UI Design - Ziyon Studio',
        description: 'Join our professional design courses and master UX/UI design, Figma, design thinking, and more with expert instructors.',
      },
      'why-us': {
        title: 'Why Choose Ziyon Studio',
        description: 'Discover what makes Ziyon Studio the premier choice for design services and education. Award-winning team, proven results.',
      },
      about: {
        title: 'About Ziyon Studio',
        description: 'Learn about our mission, vision, and the passionate team behind Ziyon Studio\'s success.',
      },
      contact: {
        title: 'Contact Us - Ziyon Studio',
        description: 'Get in touch with Ziyon Studio for your design needs or course inquiries. We\'re here to help transform your ideas into reality.',
      },
    };

    return meta[page] || meta.home;
  };

  const pageMeta = getPageMeta(currentPage);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPageChange={handlePageChange} />;
      case 'services':
        return <ZiyonServicesPage onPageChange={handlePageChange} />;
      case 'institute':
        return <ZiyonInstitutePage onPageChange={handlePageChange} />;
      case 'why-us':
        return <ZiyonWhyUsPage />;
      case 'about':
        return <ZiyonAboutPage />;
      case 'contact':
        return <ZiyonContactPage />;
      // Service Detail Pages (New Unified Pages)
      case 'service-ux-ui-design':
        return <ServiceDetailPage serviceId="ux-ui-design" onPageChange={handlePageChange} />;
      case 'service-web-design':
        return <ServiceDetailPage serviceId="web-design" onPageChange={handlePageChange} />;
      case 'service-brand-identity':
        return <ServiceDetailPage serviceId="brand-identity" onPageChange={handlePageChange} />;
      case 'service-mobile-app-design':
        return <ServiceDetailPage serviceId="mobile-app-design" onPageChange={handlePageChange} />;
      case 'service-digital-marketing':
        return <ServiceDetailPage serviceId="digital-marketing" onPageChange={handlePageChange} />;
      case 'service-design-consultation':
        return <ServiceDetailPage serviceId="design-consultation" onPageChange={handlePageChange} />;
      // Old Service Details (Keep for backward compatibility)
      case 'ux-ui-design':
        return <UXUIDesignDetail onPageChange={handlePageChange} />;
      case 'digital-marketing':
        return <DigitalMarketingDetail onPageChange={handlePageChange} />;
      // Course Details
      case 'ux-ui-design-course':
        return <UXUIDesignCourseDetail onPageChange={handlePageChange} />;
      case 'digital-marketing-course':
        return <DigitalMarketingCourseDetail onPageChange={handlePageChange} />;
      default:
        return <HomePage onPageChange={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* SEO Head */}
      <SEOHead {...pageMeta} />

      {/* Skip to content for accessibility */}
      <SkipToContent />

      {/* Scroll progress indicator */}
      <ScrollProgress />
      
      {/* Navigation with search trigger */}
      <ZiyonNavigation 
        currentPage={currentPage} 
        onPageChange={handlePageChange}
        onSearchClick={() => setSearchOpen(true)}
      />
      
      {/* Main content with proper semantic HTML */}
      <main id="main-content" role="main">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <ZiyonFooter onPageChange={handlePageChange} />
      
      {/* Floating elements */}
      <WhatsAppFloat />
      
      {/* Toast notifications */}
      <Toaster />
      
      {/* Site search overlay */}
      <SiteSearch 
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handlePageChange}
      />
      
      {/* Splash screen */}
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
    </div>
  );
}