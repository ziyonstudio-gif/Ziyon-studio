import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function BreakpointIndicator() {
  const [breakpoint, setBreakpoint] = useState('');
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const updateBreakpoint = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setDimensions({ width, height });

      if (width < 480) {
        setBreakpoint('xs');
      } else if (width < 640) {
        setBreakpoint('sm');
      } else if (width < 768) {
        setBreakpoint('md');
      } else if (width < 1024) {
        setBreakpoint('lg');
      } else if (width < 1280) {
        setBreakpoint('xl');
      } else {
        setBreakpoint('2xl');
      }
    };

    updateBreakpoint();
    window.addEventListener('resize', updateBreakpoint);
    return () => window.removeEventListener('resize', updateBreakpoint);
  }, []);

  // Hide in production
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 w-12 h-12 bg-teal-500 text-white rounded-full shadow-lg hover:bg-teal-600 transition-colors z-[9999] flex items-center justify-center text-xs font-bold"
        aria-label="Show breakpoint indicator"
      >
        {breakpoint}
      </button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 bg-black/90 text-white rounded-lg shadow-2xl p-4 z-[9999] font-mono text-xs backdrop-blur-sm"
      role="status"
      aria-live="polite"
      aria-label="Breakpoint indicator"
    >
      <div className="flex items-center justify-between gap-4 mb-2">
        <h3 className="font-bold text-teal-400">Breakpoint</h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white transition-colors"
          aria-label="Hide breakpoint indicator"
        >
          ×
        </button>
      </div>
      
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-gray-400">Current:</span>
          <span className="font-bold text-teal-400 text-sm">{breakpoint}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-gray-400">Width:</span>
          <span className="text-white">{dimensions.width}px</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-gray-400">Height:</span>
          <span className="text-white">{dimensions.height}px</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-700 space-y-1">
        <div className={`flex items-center gap-2 ${breakpoint === 'xs' ? 'text-teal-400 font-bold' : 'text-gray-500'}`}>
          <span className="w-2 h-2 rounded-full bg-current"></span>
          <span>xs: &lt;480px</span>
        </div>
        <div className={`flex items-center gap-2 ${breakpoint === 'sm' ? 'text-teal-400 font-bold' : 'text-gray-500'}`}>
          <span className="w-2 h-2 rounded-full bg-current"></span>
          <span>sm: 480-640px</span>
        </div>
        <div className={`flex items-center gap-2 ${breakpoint === 'md' ? 'text-teal-400 font-bold' : 'text-gray-500'}`}>
          <span className="w-2 h-2 rounded-full bg-current"></span>
          <span>md: 640-768px</span>
        </div>
        <div className={`flex items-center gap-2 ${breakpoint === 'lg' ? 'text-teal-400 font-bold' : 'text-gray-500'}`}>
          <span className="w-2 h-2 rounded-full bg-current"></span>
          <span>lg: 768-1024px</span>
        </div>
        <div className={`flex items-center gap-2 ${breakpoint === 'xl' ? 'text-teal-400 font-bold' : 'text-gray-500'}`}>
          <span className="w-2 h-2 rounded-full bg-current"></span>
          <span>xl: 1024-1280px</span>
        </div>
        <div className={`flex items-center gap-2 ${breakpoint === '2xl' ? 'text-teal-400 font-bold' : 'text-gray-500'}`}>
          <span className="w-2 h-2 rounded-full bg-current"></span>
          <span>2xl: &gt;1280px</span>
        </div>
      </div>
    </motion.div>
  );
}
