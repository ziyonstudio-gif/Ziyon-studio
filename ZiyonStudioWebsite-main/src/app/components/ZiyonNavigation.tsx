import { Menu, X, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import zionLogo from 'figma:asset/e1a87e9c66ec77a06ba29808f87a0b9183953ba6.png';
import { motion, AnimatePresence } from 'motion/react';

interface ZiyonNavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  onSearchClick?: () => void;
}

export function ZiyonNavigation({ currentPage, onPageChange, onSearchClick }: ZiyonNavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Institute', id: 'institute' },
    { name: 'Why Us', id: 'why-us' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (pageId: string) => {
    onPageChange(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Determine nav text color based on page and scroll
  const isHome = currentPage === 'home';
  const isLightNav = isHome && !scrolled;
  const navTextColor = isLightNav ? 'text-gray-900 hover:text-teal-600' : 'text-gray-300 hover:text-white';
  const navBg = scrolled 
    ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 py-4' 
    : isHome 
      ? 'bg-transparent py-6' 
      : 'bg-transparent py-6'; // Can add gradient for non-home pages if needed

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group"
            aria-label="Ziyon Studio home"
          >
            <img
              src={zionLogo}
              alt="Ziyon Studio"
              className="h-10 w-auto object-contain transition-all duration-300 group-hover:scale-105"
            />
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  currentPage === item.id
                    ? isLightNav ? 'text-teal-600 bg-teal-50' : 'text-teal-400 bg-teal-500/10'
                    : isLightNav ? 'text-gray-700 hover:text-black hover:bg-gray-100' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                aria-current={currentPage === item.id ? 'page' : undefined}
              >
                {item.name}
                {currentPage === item.id && (
                  <motion.div
                    layoutId="activeTab"
                    className={`absolute inset-0 rounded-full border ${isLightNav ? 'border-teal-200' : 'border-teal-500/30'}`}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
            
            {/* Search Button */}
            {onSearchClick && (
              <button
                onClick={onSearchClick}
                className={`ml-2 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isLightNav 
                    ? 'text-gray-700 hover:text-black hover:bg-gray-100' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                aria-label="Search site"
              >
                <Search className="w-4 h-4" />
                <span className="hidden lg:inline">Search</span>
                <kbd className="hidden xl:inline px-2 py-0.5 text-xs bg-white/10 border border-white/20 rounded">
                  ⌘K
                </kbd>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-full transition-colors ${
              isLightNav ? 'text-black hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className={`pt-4 pb-6 flex flex-col gap-2 rounded-xl mt-2 px-4 ${isLightNav ? 'bg-white/90 backdrop-blur-md shadow-xl' : 'bg-black/90 backdrop-blur-md'}`}>
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left px-4 py-3 rounded-xl font-medium transition-colors ${
                      currentPage === item.id
                        ? isLightNav ? 'bg-teal-50 text-teal-700' : 'bg-teal-500/10 text-teal-400'
                        : isLightNav ? 'text-gray-700 hover:text-black hover:bg-gray-100' : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                    aria-current={currentPage === item.id ? 'page' : undefined}
                  >
                    {item.name}
                  </button>
                ))}
                
                {/* Mobile Search Button */}
                {onSearchClick && (
                  <button
                    onClick={() => {
                      onSearchClick();
                      setMobileMenuOpen(false);
                    }}
                    className={`text-left px-4 py-3 rounded-xl font-medium transition-colors flex items-center gap-2 ${
                      isLightNav ? 'text-gray-700 hover:text-black hover:bg-gray-100' : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Search className="w-4 h-4" />
                    Search
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}