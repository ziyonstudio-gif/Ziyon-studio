import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Sparkles, 
  ArrowRight,
  Zap,
  Star,
  Gift
} from 'lucide-react';

interface MiniQuoteButtonProps {
  onQuoteClick: () => void;
  className?: string;
  label?: string;
  showTooltip?: boolean;
}

export function MiniQuoteButton({ 
  onQuoteClick, 
  className = '',
  label = 'Quote',
  showTooltip = true
}: MiniQuoteButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPressed(true);
    setIsLoading(true);
    setClickCount(prev => prev + 1);
    
    // Quick loading simulation
    await new Promise(resolve => setTimeout(resolve, 400));
    
    setIsLoading(false);
    setIsPressed(false);
    onQuoteClick();
  };

  return (
    <div className="relative inline-block">
      {/* Main mini button */}
      <motion.button
        ref={buttonRef}
        className={`
          group relative overflow-hidden rounded-lg
          px-3 py-2 min-w-[80px] h-9
          text-sm font-medium text-white
          bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500
          border border-purple-400/50
          shadow-md hover:shadow-lg hover:shadow-purple-500/25
          backdrop-blur-sm
          transition-all duration-200 ease-out
          focus:outline-none focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-1
          disabled:opacity-50 disabled:cursor-not-allowed
          ${className}
        `}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
        disabled={isLoading}
        whileHover={{ 
          scale: 1.05,
          boxShadow: "0 8px 25px rgba(139, 92, 246, 0.3)"
        }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Animated background shimmer */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%', skewX: 45 }}
          animate={isHovered ? { x: '200%' } : { x: '-100%' }}
          transition={{ duration: 0.8, repeat: isHovered ? Infinity : 0, repeatDelay: 1 }}
        />

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center gap-1.5">
          {/* Icon with micro-rotation */}
          <motion.div
            animate={isLoading ? {
              rotate: 360,
              scale: [1, 1.1, 1]
            } : isHovered ? {
              rotate: [0, 5, -5, 0],
              scale: [1, 1.05, 1]
            } : {}}
            transition={{ 
              duration: isLoading ? 0.6 : 1.2, 
              repeat: isLoading ? Infinity : (isHovered ? Infinity : 0),
              ease: "easeInOut"
            }}
          >
            <Calculator className="h-3.5 w-3.5" />
          </motion.div>

          {/* Text with subtle animation */}
          <motion.span
            className="text-xs font-semibold"
            animate={isHovered ? { 
              scale: [1, 1.02, 1],
              letterSpacing: ['0em', '0.01em', '0em']
            } : {}}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {isLoading ? 'Loading...' : label}
          </motion.span>

          {/* Mini arrow */}
          <motion.div
            animate={isLoading ? {
              x: [0, 2, 0],
              opacity: [1, 0.5, 1]
            } : isHovered ? {
              x: [0, 1, 0]
            } : {}}
            transition={{ 
              duration: isLoading ? 0.5 : 1, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <ArrowRight className="h-3 w-3" />
          </motion.div>
        </div>

        {/* Loading progress bar */}
        {isLoading && (
          <motion.div
            className="absolute bottom-0 left-0 h-0.5 bg-white/60 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        )}

        {/* Corner sparkles */}
        <AnimatePresence>
          {isHovered && (
            <>
              <motion.div
                className="absolute top-0.5 right-0.5"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  rotate: [0, 180, 360]
                }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Sparkles className="h-2 w-2 text-white/70" />
              </motion.div>

              <motion.div
                className="absolute bottom-0.5 left-0.5"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  rotate: [360, 180, 0]
                }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
              >
                <Zap className="h-1.5 w-1.5 text-white/70" />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Click success particles */}
        <AnimatePresence>
          {clickCount > 0 && (
            <motion.div
              key={clickCount}
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              {Array.from({ length: 4 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-yellow-400 rounded-full"
                  style={{
                    left: '50%',
                    top: '50%'
                  }}
                  initial={{ 
                    scale: 0,
                    x: 0,
                    y: 0
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    x: [0, (Math.cos(i * 90 * Math.PI / 180) * 20)],
                    y: [0, (Math.sin(i * 90 * Math.PI / 180) * 20)]
                  }}
                  transition={{ 
                    duration: 0.6,
                    ease: "easeOut"
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Compact tooltip */}
      <AnimatePresence>
        {isHovered && showTooltip && !isLoading && (
          <motion.div
            className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/90 text-white px-2 py-1 rounded text-xs backdrop-blur-md border border-white/20 whitespace-nowrap z-50"
            initial={{ opacity: 0, y: 2, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.95 }}
            transition={{ duration: 0.15 }}
          >
            <div className="flex items-center gap-1">
              <Gift className="h-2.5 w-2.5 text-green-400" />
              <span>Free Quote</span>
            </div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-2 border-transparent border-t-black/90" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover glow effect */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute inset-0 border border-purple-400/40 rounded-lg"
            style={{
              width: '105%',
              height: '105%',
              left: '-2.5%',
              top: '-2.5%'
            }}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ 
              opacity: [0, 0.4, 0],
              scale: [1, 1.02, 1]
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Icon-only mini button for tight spaces
export function IconQuoteButton({ 
  onQuoteClick, 
  className = '',
  showTooltip = true
}: { 
  onQuoteClick: () => void; 
  className?: string;
  showTooltip?: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300));
    setIsLoading(false);
    onQuoteClick();
  };

  return (
    <div className="relative inline-block">
      <motion.button
        className={`
          relative overflow-hidden rounded-lg
          w-8 h-8 
          text-white
          bg-gradient-to-r from-purple-500 to-blue-500
          border border-purple-400/50
          shadow-md hover:shadow-lg hover:shadow-purple-500/25
          backdrop-blur-sm
          transition-all duration-200 ease-out
          focus:outline-none focus:ring-2 focus:ring-purple-400/50
          disabled:opacity-50 disabled:cursor-not-allowed
          ${className}
        `}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
        disabled={isLoading}
        whileHover={{ 
          scale: 1.1,
          rotate: 5,
          boxShadow: "0 8px 20px rgba(139, 92, 246, 0.4)"
        }}
        whileTap={{ scale: 0.9, rotate: -5 }}
      >
        <motion.div
          className="flex items-center justify-center h-full"
          animate={isLoading ? {
            rotate: 360,
            scale: [1, 1.1, 1]
          } : isHovered ? {
            scale: [1, 1.05, 1]
          } : {}}
          transition={{ 
            duration: isLoading ? 0.5 : 1, 
            repeat: isLoading ? Infinity : (isHovered ? Infinity : 0)
          }}
        >
          <Calculator className="h-4 w-4" />
        </motion.div>

        {/* Spinning border on hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="absolute inset-0 border-2 border-white/30 rounded-lg"
              initial={{ rotate: 0, opacity: 0 }}
              animate={{ 
                rotate: 360,
                opacity: [0, 0.6, 0]
              }}
              exit={{ opacity: 0 }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          )}
        </AnimatePresence>
      </motion.button>

      {/* Tooltip */}
      <AnimatePresence>
        {isHovered && showTooltip && !isLoading && (
          <motion.div
            className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/90 text-white px-2 py-1 rounded text-xs backdrop-blur-md border border-white/20 whitespace-nowrap z-50"
            initial={{ opacity: 0, y: 2, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.95 }}
            transition={{ duration: 0.15 }}
          >
            Quote
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-2 border-transparent border-t-black/90" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}