import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Home, Briefcase, GraduationCap, Folder, User, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { useTheme } from './ThemeProvider';
import zionLogo from 'figma:asset/e1a87e9c66ec77a06ba29808f87a0b9183953ba6.png';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { actualTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'studio', label: 'Studio', icon: Briefcase },
    { id: 'institute', label: 'Institute', icon: GraduationCap },
    { id: 'about', label: 'About', icon: User },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];

  const handleNavigation = (page: string) => {
    onPageChange(page);
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md bg-white/95 shadow-md border-b border-gray-200/50`}
        style={{ 
          height: '80px'
        }}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="h-full px-4 max-w-7xl mx-auto">
          <div className="flex items-center justify-between h-full">
            {/* Logo Section - Left Side */}
            <motion.div
              className="flex items-center cursor-pointer"
              onClick={() => handleNavigation('home')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={zionLogo}
                alt="Ziyon Studio"
                className="h-12 w-auto object-contain"
                style={{ aspectRatio: 'auto' }}
              />
            </motion.div>

            {/* Desktop Menu - Center/Right Side */}
            <div className="hidden lg:flex items-center space-x-1">
              {navigationItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Button
                      onClick={() => handleNavigation(item.id)}
                      className={`relative px-4 py-2 h-10 rounded-lg transition-all duration-300 flex items-center gap-2 font-['Poppins'] font-medium text-sm backdrop-blur-sm ${
                        isActive
                          ? 'bg-teal-500 text-white shadow-md hover:bg-teal-600'
                          : 'bg-gray-100 text-gray-700 hover:bg-teal-50 hover:text-teal-600 border border-gray-200'
                      }`}
                      variant="ghost"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                      
                      {/* Active indicator */}
                      {isActive && (
                        <motion.div
                          className="absolute -bottom-1 left-1/2 w-1 h-1 bg-white rounded-full"
                          initial={{ scale: 0, x: '-50%' }}
                          animate={{ scale: 1, x: '-50%' }}
                          layoutId="activeIndicator"
                        />
                      )}
                    </Button>
                  </motion.div>
                );
              })}
              

            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-2">
              <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-center w-10 h-10 rounded-lg transition-colors duration-200 backdrop-blur-sm bg-gray-100 hover:bg-teal-50 border border-gray-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={{ rotate: isOpen ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isOpen ? (
                    <X className="h-5 w-5 text-gray-700" />
                  ) : (
                    <Menu className="h-5 w-5 text-gray-700" />
                  )}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Content */}
            <motion.div
              className="absolute top-20 right-4 left-4 bg-white/95 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md border border-gray-200/30"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            >
              <div className="p-6">
                {/* Mobile Logo */}
                <motion.div
                  className="flex items-center justify-center pb-6 mb-6 border-b border-gray-300"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <img
                    src={zionLogo}
                    alt="Ziyon Studio"
                    className="h-10 w-auto object-contain mr-3"
                  />
                  <div>
                    <h2 className="text-lg font-bold font-['Poppins'] drop-shadow-sm transition-colors duration-300 text-gray-900">
                      Ziyon Studio
                    </h2>
                    <p className="text-xs font-['Poppins'] drop-shadow-sm transition-colors duration-300 text-gray-600">
                      Design & Education
                    </p>
                  </div>
                </motion.div>

                {/* Mobile Navigation Items */}
                <nav className="space-y-2">
                  {navigationItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
                      >
                        <Button
                          onClick={() => handleNavigation(item.id)}
                          className={`w-full justify-start px-4 py-3 h-12 rounded-xl transition-all duration-200 flex items-center gap-3 font-['Poppins'] font-medium backdrop-blur-sm ${
                            isActive
                              ? 'bg-teal-500 text-white shadow-md hover:bg-teal-600'
                              : 'bg-gray-100 text-gray-700 hover:bg-teal-50 hover:text-teal-600 border border-gray-200'
                          }`}
                          variant="ghost"
                        >
                          <Icon className="h-5 w-5" />
                          <span className="text-base">{item.label}</span>
                          
                          {/* Active indicator */}
                          {isActive && (
                            <motion.div
                              className="ml-auto w-2 h-2 bg-white rounded-full"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              layoutId="mobileActiveIndicator"
                            />
                          )}
                        </Button>
                      </motion.div>
                    );
                  })}
                </nav>



                {/* Mobile Footer */}
                <motion.div
                  className="mt-6 pt-6 border-t text-center border-gray-300"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <p className="text-xs font-['Poppins'] drop-shadow-sm transition-colors duration-300 text-gray-600">
                    Crafting Experiences. Creating Creators.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}