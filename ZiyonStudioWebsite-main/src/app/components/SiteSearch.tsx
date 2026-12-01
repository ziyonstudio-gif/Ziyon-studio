import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight } from 'lucide-react';
import { useKeyboardNavigation, useFocusTrap } from './useA11y';
import { useRef } from 'react';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  page: string;
  category: string;
}

interface SiteSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
}

const searchContent: SearchResult[] = [
  // Services
  { id: 's1', title: 'UX/UI Design', description: 'Professional user experience and interface design services', page: 'service-ux-ui-design', category: 'Services' },
  { id: 's2', title: 'Web Design', description: 'Modern and responsive website design', page: 'service-web-design', category: 'Services' },
  { id: 's3', title: 'Brand Identity', description: 'Complete brand identity and visual design', page: 'service-brand-identity', category: 'Services' },
  { id: 's4', title: 'Mobile App Design', description: 'Native and cross-platform mobile app design', page: 'service-mobile-app-design', category: 'Services' },
  { id: 's5', title: 'Digital Marketing', description: 'Strategic digital marketing solutions', page: 'service-digital-marketing', category: 'Services' },
  { id: 's6', title: 'Design Consultation', description: 'Expert design consultation and strategy', page: 'service-design-consultation', category: 'Services' },
  
  // Pages
  { id: 'p1', title: 'Home', description: 'Ziyon Studio homepage', page: 'home', category: 'Pages' },
  { id: 'p2', title: 'Services', description: 'Explore our design services', page: 'services', category: 'Pages' },
  { id: 'p3', title: 'Institute', description: 'Learn design with our courses', page: 'institute', category: 'Pages' },
  { id: 'p4', title: 'Why Choose Us', description: 'Why choose Ziyon Studio', page: 'why-us', category: 'Pages' },
  { id: 'p5', title: 'About', description: 'About Ziyon Studio', page: 'about', category: 'Pages' },
  { id: 'p6', title: 'Contact', description: 'Get in touch with us', page: 'contact', category: 'Pages' },
  
  // Courses
  { id: 'c1', title: 'UX/UI Design Course', description: 'Complete UX/UI design training program', page: 'ux-ui-design-course', category: 'Courses' },
  { id: 'c2', title: 'Digital Marketing Course', description: 'Comprehensive digital marketing course', page: 'digital-marketing-course', category: 'Courses' },
  
  // Keywords
  { id: 'k1', title: 'Figma Training', description: 'Learn Figma with expert instructors', page: 'institute', category: 'Training' },
  { id: 'k2', title: 'UI Design Tools', description: 'Master modern design tools', page: 'institute', category: 'Training' },
  { id: 'k3', title: 'Design Portfolio', description: 'Build your design portfolio', page: 'institute', category: 'Training' },
  { id: 'k4', title: 'User Research', description: 'Learn user research methodologies', page: 'service-ux-ui-design', category: 'Services' },
  { id: 'k5', title: 'Wireframing', description: 'Create effective wireframes', page: 'service-ux-ui-design', category: 'Services' },
  { id: 'k6', title: 'Prototyping', description: 'Build interactive prototypes', page: 'service-ux-ui-design', category: 'Services' },
];

export function SiteSearch({ isOpen, onClose, onNavigate }: SiteSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus trap for accessibility
  useFocusTrap(searchRef, isOpen);

  // Search function
  const performSearch = useCallback((searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    const lowerQuery = searchQuery.toLowerCase();
    const filtered = searchContent.filter(item => 
      item.title.toLowerCase().includes(lowerQuery) ||
      item.description.toLowerCase().includes(lowerQuery) ||
      item.category.toLowerCase().includes(lowerQuery)
    );

    // Sort by relevance (exact title match first)
    filtered.sort((a, b) => {
      const aTitle = a.title.toLowerCase();
      const bTitle = b.title.toLowerCase();
      
      if (aTitle.startsWith(lowerQuery) && !bTitle.startsWith(lowerQuery)) return -1;
      if (!aTitle.startsWith(lowerQuery) && bTitle.startsWith(lowerQuery)) return 1;
      
      return 0;
    });

    setResults(filtered.slice(0, 8)); // Show max 8 results
    setSelectedIndex(0);
  }, []);

  useEffect(() => {
    performSearch(query);
  }, [query, performSearch]);

  // Keyboard navigation
  useKeyboardNavigation(
    () => {
      if (results.length > 0) {
        handleResultClick(results[selectedIndex]);
      }
    },
    onClose,
    (direction) => {
      if (direction === 'down') {
        setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
      } else if (direction === 'up') {
        setSelectedIndex(prev => Math.max(prev - 1, 0));
      }
    }
  );

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleResultClick = (result: SearchResult) => {
    onNavigate(result.page);
    onClose();
    setQuery('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Search Container */}
        <motion.div
          ref={searchRef}
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
          role="dialog"
          aria-label="Site search"
          aria-modal="true"
        >
          {/* Search Input */}
          <div className="flex items-center gap-4 p-6 border-b border-gray-200 dark:border-gray-700">
            <Search className="w-6 h-6 text-teal-500" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services, courses, or pages..."
              className="flex-1 bg-transparent outline-none text-lg text-gray-900 dark:text-white placeholder:text-gray-400"
              aria-label="Search input"
              aria-describedby="search-instructions"
            />
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              aria-label="Close search"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Hidden instructions for screen readers */}
          <div id="search-instructions" className="sr-only">
            Use arrow keys to navigate results, Enter to select, Escape to close
          </div>

          {/* Results */}
          <div className="max-h-96 overflow-y-auto">
            {query && results.length === 0 && (
              <div className="p-8 text-center text-gray-500">
                <p>No results found for "{query}"</p>
              </div>
            )}

            {results.length > 0 && (
              <div role="listbox" aria-label="Search results">
                {results.map((result, index) => (
                  <motion.button
                    key={result.id}
                    onClick={() => handleResultClick(result)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left ${
                      selectedIndex === index ? 'bg-teal-50 dark:bg-teal-900/20' : ''
                    }`}
                    role="option"
                    aria-selected={selectedIndex === index}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-teal-500 uppercase tracking-wider">
                          {result.category}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {result.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {result.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400" aria-hidden="true" />
                  </motion.button>
                ))}
              </div>
            )}

            {!query && (
              <div className="p-8">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Popular Searches
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['UX/UI Design', 'Web Design', 'Courses', 'Portfolio', 'Contact'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:text-teal-600 dark:hover:text-teal-400 transition-colors text-sm"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Keyboard shortcuts hint */}
          <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <kbd className="px-2 py-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded">↑↓</kbd>
                Navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-2 py-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded">↵</kbd>
                Select
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-2 py-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded">Esc</kbd>
                Close
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// Search trigger button component
export function SearchTrigger({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg hover:bg-white/20 transition-all"
      aria-label="Open search"
    >
      <Search className="w-4 h-4" aria-hidden="true" />
      <span className="text-sm hidden sm:inline">Search</span>
      <kbd className="hidden lg:inline px-2 py-0.5 text-xs bg-white/10 border border-white/20 rounded">
        Ctrl K
      </kbd>
    </button>
  );
}
