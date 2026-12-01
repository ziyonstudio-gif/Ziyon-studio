import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { 
  Calculator, 
  Sparkles, 
  Zap, 
  Star, 
  ArrowRight,
  MousePointer2,
  Waves,
  Activity,
  Target,
  Gift
} from 'lucide-react';

interface CompactQuoteButtonProps {
  onQuoteClick: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'magic' | 'premium';
  size?: 'sm' | 'md' | 'lg';
}

export function CompactQuoteButton({ 
  onQuoteClick, 
  className = '',
  variant = 'magic',
  size = 'md'
}: CompactQuoteButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [energyLevel, setEnergyLevel] = useState(0);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [particles, setParticles] = useState<Array<{ 
    id: number; 
    x: number; 
    y: number; 
    color: string;
    delay: number;
  }>>([]);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  const springY = useSpring(mouseY, { damping: 30, stiffness: 200 });

  // Size configurations
  const sizeConfig = {
    sm: {
      padding: 'px-4 py-2',
      text: 'text-sm',
      icon: 'h-4 w-4',
      height: 'h-10',
      width: 'min-w-[120px]'
    },
    md: {
      padding: 'px-6 py-3',
      text: 'text-base',
      icon: 'h-5 w-5',
      height: 'h-12',
      width: 'min-w-[160px]'
    },
    lg: {
      padding: 'px-8 py-4',
      text: 'text-lg',
      icon: 'h-6 w-6',
      height: 'h-14',
      width: 'min-w-[200px]'
    }
  };

  // Variant configurations
  const variantConfig = {
    primary: {
      bg: 'from-amber-500 via-orange-500 to-red-500',
      border: 'border-orange-400/50',
      glow: 'shadow-orange-500/50',
      text: 'text-white',
      particles: ['#FFD700', '#FF6B00', '#FF0000']
    },
    secondary: {
      bg: 'from-red-500 via-pink-500 to-purple-500',
      border: 'border-pink-400/50',
      glow: 'shadow-pink-500/50',
      text: 'text-white',
      particles: ['#FF0000', '#FF1493', '#8B00FF']
    },
    magic: {
      bg: 'from-purple-500 via-indigo-500 to-blue-500',
      border: 'border-purple-400/50',
      glow: 'shadow-purple-500/50',
      text: 'text-white',
      particles: ['#8B5CF6', '#6366F1', '#3B82F6']
    },
    premium: {
      bg: 'from-yellow-400 via-amber-500 to-orange-500',
      border: 'border-yellow-400/50',
      glow: 'shadow-yellow-500/50',
      text: 'text-black',
      particles: ['#FBBF24', '#F59E0B', '#EA580C']
    }
  };

  const config = {
    size: sizeConfig[size],
    variant: variantConfig[variant]
  };

  // Mouse tracking for magnetic effect
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (e.clientX - centerX) * 0.15;
    const deltaY = (e.clientY - centerY) * 0.15;
    
    mouseX.set(deltaX);
    mouseY.set(deltaY);
    
    // Update energy based on movement
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    setEnergyLevel(prev => Math.min(100, prev + distance * 0.5));
  }, [mouseX, mouseY]);

  // Create ripple effect
  const createRipple = useCallback((e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = { id: Date.now(), x, y };
    setRipples(prev => [...prev, newRipple]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);
  }, []);

  // Create particle burst
  const createParticleBurst = useCallback(() => {
    const colors = config.variant.particles;
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: 50 + (Math.random() - 0.5) * 20,
      y: 50 + (Math.random() - 0.5) * 20,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: i * 0.05
    }));
    
    setParticles(newParticles);
    
    setTimeout(() => {
      setParticles([]);
    }, 1000);
  }, [config.variant.particles]);

  // Energy decay
  useEffect(() => {
    if (energyLevel > 0) {
      const timer = setTimeout(() => {
        setEnergyLevel(prev => Math.max(0, prev - 2));
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [energyLevel]);

  // Handle click
  const handleClick = async (e: React.MouseEvent) => {
    setIsPressed(true);
    setIsLoading(true);
    createRipple(e);
    createParticleBurst();
    setEnergyLevel(100);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 600));
    
    setIsLoading(false);
    setIsPressed(false);
    onQuoteClick();
  };

  return (
    <div className="relative inline-block">
      {/* Floating micro-particles */}
      <AnimatePresence>
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute w-1.5 h-1.5 rounded-full pointer-events-none"
            style={{
              backgroundColor: particle.color,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              boxShadow: `0 0 8px ${particle.color}`
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
              x: [(Math.random() - 0.5) * 80],
              y: [(Math.random() - 0.5) * 80],
              rotate: [0, 360]
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{
              duration: 1,
              delay: particle.delay,
              ease: "easeOut"
            }}
          />
        ))}
      </AnimatePresence>

      {/* Main button */}
      <motion.button
        ref={buttonRef}
        className={`
          group relative overflow-hidden rounded-xl
          ${config.size.padding} ${config.size.text} ${config.size.height} ${config.size.width}
          font-semibold ${config.variant.text}
          bg-gradient-to-r ${config.variant.bg}
          border-2 ${config.variant.border}
          shadow-lg ${config.variant.glow}
          backdrop-blur-sm
          transition-all duration-300 ease-out
          focus:outline-none focus:ring-2 focus:ring-purple-500/50
          disabled:opacity-50 disabled:cursor-not-allowed
          ${className}
        `}
        style={{
          x: springX,
          y: springY,
          boxShadow: `0 4px 20px rgba(139, 92, 246, ${0.2 + energyLevel * 0.003})`
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setEnergyLevel(0);
          mouseX.set(0);
          mouseY.set(0);
        }}
        onMouseMove={handleMouseMove}
        onClick={handleClick}
        disabled={isLoading}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Energy glow background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/20 to-white/10 rounded-xl"
          animate={isHovered ? {
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.02, 1]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Ripple effects */}
        <AnimatePresence>
          {ripples.map(ripple => (
            <motion.div
              key={ripple.id}
              className="absolute rounded-full bg-white/30"
              style={{
                left: ripple.x,
                top: ripple.y,
                transform: 'translate(-50%, -50%)'
              }}
              initial={{ width: 0, height: 0, opacity: 1 }}
              animate={{ 
                width: 120, 
                height: 120, 
                opacity: 0 
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          ))}
        </AnimatePresence>

        {/* Content container */}
        <div className="relative z-10 flex items-center justify-center gap-2">
          {/* Dynamic icon */}
          <motion.div
            animate={isLoading ? {
              rotate: 360,
              scale: [1, 1.2, 1]
            } : isHovered ? {
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            } : {}}
            transition={{ 
              duration: isLoading ? 1 : 2, 
              repeat: isLoading ? Infinity : (isHovered ? Infinity : 0),
              ease: "easeInOut"
            }}
          >
            {isLoading ? (
              <Activity className={config.size.icon} />
            ) : (
              <Calculator className={config.size.icon} />
            )}
          </motion.div>

          {/* Text content */}
          <motion.span
            animate={isHovered ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {isLoading ? 'Processing...' : 'Get Quote'}
          </motion.span>

          {/* Arrow with micro-animation */}
          <motion.div
            animate={isLoading ? {
              x: [0, 4, 0],
              opacity: [1, 0.5, 1]
            } : isHovered ? {
              x: [0, 3, 0]
            } : {}}
            transition={{ 
              duration: isLoading ? 0.8 : 1.5, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <ArrowRight className={`${config.size.icon} transition-transform duration-200`} />
          </motion.div>
        </div>

        {/* Energy progress indicator */}
        {energyLevel > 0 && (
          <motion.div
            className="absolute bottom-0 left-0 h-0.5 bg-white/60 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${energyLevel}%` }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Loading progress */}
        {isLoading && (
          <motion.div
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-white/40 via-white/80 to-white/40 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        )}

        {/* Corner sparkles */}
        <motion.div
          className="absolute top-1 right-1"
          animate={isHovered ? {
            rotate: [0, 180, 360],
            scale: [0, 1, 0],
            opacity: [0, 1, 0]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className="h-2 w-2 text-white/60" />
        </motion.div>

        <motion.div
          className="absolute bottom-1 left-1"
          animate={isHovered ? {
            rotate: [360, 180, 0],
            scale: [0, 1, 0],
            opacity: [0, 1, 0]
          } : {}}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        >
          <Zap className="h-2 w-2 text-white/60" />
        </motion.div>

        {/* Hover glow ring */}
        <motion.div
          className="absolute inset-0 border border-white/20 rounded-xl"
          animate={isHovered ? {
            scale: [1, 1.05, 1],
            opacity: [0.2, 0.4, 0.2]
          } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.button>

      {/* Compact tooltip */}
      <AnimatePresence>
        {isHovered && !isLoading && (
          <motion.div
            className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-black/90 text-white px-3 py-1 rounded-lg text-xs backdrop-blur-md border border-white/20 whitespace-nowrap"
            initial={{ opacity: 0, y: 5, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-1">
              <Gift className="h-3 w-3 text-green-400" />
              <span>Free • Instant</span>
            </div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-2 border-transparent border-t-black/90" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Energy field visualization */}
      {energyLevel > 50 && (
        <motion.div
          className="absolute inset-0 border border-purple-400/30 rounded-xl"
          style={{
            width: '110%',
            height: '110%',
            left: '-5%',
            top: '-5%'
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </div>
  );
}

// Preset variants for easy use
export function PrimaryCompactQuote({ onQuoteClick, className }: { onQuoteClick: () => void; className?: string }) {
  return <CompactQuoteButton onQuoteClick={onQuoteClick} variant="primary" size="md" className={className} />;
}

export function MagicCompactQuote({ onQuoteClick, className }: { onQuoteClick: () => void; className?: string }) {
  return <CompactQuoteButton onQuoteClick={onQuoteClick} variant="magic" size="md" className={className} />;
}

export function SmallQuoteButton({ onQuoteClick, className }: { onQuoteClick: () => void; className?: string }) {
  return <CompactQuoteButton onQuoteClick={onQuoteClick} variant="magic" size="sm" className={className} />;
}