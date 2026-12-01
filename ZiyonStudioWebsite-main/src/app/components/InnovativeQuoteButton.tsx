import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Zap, 
  Calculator, 
  Rocket, 
  Star, 
  Crown, 
  Diamond, 
  Palette,
  Wand2,
  ArrowRight,
  MousePointer,
  Gift,
  Target,
  TrendingUp,
  Lightbulb,
  Gem
} from 'lucide-react';

interface InnovativeQuoteButtonProps {
  onQuoteClick: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'primary' | 'secondary' | 'magic' | 'premium';
}

export function InnovativeQuoteButton({ 
  onQuoteClick, 
  className = '', 
  size = 'lg',
  variant = 'magic'
}: InnovativeQuoteButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);
  const [magneticOffset, setMagneticOffset] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rippleId = useRef(0);
  const particleId = useRef(0);

  // Size configurations
  const sizeConfig = {
    sm: {
      padding: 'px-6 py-3',
      text: 'text-sm',
      icon: 'h-4 w-4',
      minHeight: 'min-h-[48px]',
      spacing: 'gap-2'
    },
    md: {
      padding: 'px-8 py-4',
      text: 'text-base',
      icon: 'h-5 w-5',
      minHeight: 'min-h-[56px]',
      spacing: 'gap-3'
    },
    lg: {
      padding: 'px-10 py-5',
      text: 'text-lg',
      icon: 'h-6 w-6',
      minHeight: 'min-h-[64px]',
      spacing: 'gap-3'
    },
    xl: {
      padding: 'px-12 py-6',
      text: 'text-xl',
      icon: 'h-7 w-7',
      minHeight: 'min-h-[72px]',
      spacing: 'gap-4'
    }
  };

  // Variant configurations
  const variantConfig = {
    primary: {
      bg: 'from-amber-500 via-amber-600 to-orange-600',
      border: 'border-amber-400/50',
      glow: 'shadow-amber-500/50',
      text: 'text-white',
      icon: Calculator
    },
    secondary: {
      bg: 'from-red-500 via-red-600 to-pink-600',
      border: 'border-red-400/50',
      glow: 'shadow-red-500/50',
      text: 'text-white',
      icon: Rocket
    },
    magic: {
      bg: 'from-purple-500 via-indigo-600 to-blue-600',
      border: 'border-purple-400/50',
      glow: 'shadow-purple-500/50',
      text: 'text-white',
      icon: Wand2
    },
    premium: {
      bg: 'from-yellow-400 via-amber-500 to-orange-500',
      border: 'border-yellow-400/50',
      glow: 'shadow-yellow-500/50',
      text: 'text-black',
      icon: Crown
    }
  };

  const config = {
    size: sizeConfig[size],
    variant: variantConfig[variant]
  };

  // Magnetic effect
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    const maxDistance = 150;
    
    if (distance < maxDistance) {
      const force = (maxDistance - distance) / maxDistance;
      setMagneticOffset({
        x: deltaX * force * 0.3,
        y: deltaY * force * 0.3
      });
    } else {
      setMagneticOffset({ x: 0, y: 0 });
    }
  };

  // Ripple effect
  const createRipple = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = { id: rippleId.current++, x, y };
    setRipples(prev => [...prev, newRipple]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 1000);
  };

  // Particle burst effect
  const createParticleBurst = () => {
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: particleId.current++,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: i * 0.05
    }));
    
    setParticles(newParticles);
    
    setTimeout(() => {
      setParticles([]);
    }, 2000);
  };

  // Handle click
  const handleClick = (e: React.MouseEvent) => {
    setIsPressed(true);
    createRipple(e);
    createParticleBurst();
    
    setTimeout(() => {
      setIsPressed(false);
      onQuoteClick();
    }, 150);
  };

  // Generate floating icons
  const FloatingIcon = ({ Icon, delay = 0, duration = 3 }: { Icon: any; delay?: number; duration?: number }) => (
    <motion.div
      className="absolute pointer-events-none"
      initial={{ 
        opacity: 0, 
        scale: 0, 
        x: Math.random() * 200 - 100,
        y: Math.random() * 200 - 100,
        rotate: 0
      }}
      animate={isHovered ? {
        opacity: [0, 1, 0],
        scale: [0, 1.5, 0],
        x: [Math.random() * 200 - 100, Math.random() * 300 - 150],
        y: [Math.random() * 200 - 100, Math.random() * 300 - 150],
        rotate: [0, 360]
      } : {}}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatType: "loop"
      }}
    >
      <Icon className="h-4 w-4 text-white/30" />
    </motion.div>
  );

  // Reset magnetic effect on mouse leave
  useEffect(() => {
    const handleMouseLeave = () => {
      setMagneticOffset({ x: 0, y: 0 });
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const MainIcon = config.variant.icon;

  return (
    <div className="relative inline-block">
      {/* Floating background icons */}
      {isHovered && (
        <div className="absolute inset-0 w-full h-full">
          <FloatingIcon Icon={Sparkles} delay={0} duration={2.5} />
          <FloatingIcon Icon={Star} delay={0.2} duration={3} />
          <FloatingIcon Icon={Diamond} delay={0.4} duration={2.8} />
          <FloatingIcon Icon={Gem} delay={0.6} duration={3.2} />
          <FloatingIcon Icon={Target} delay={0.8} duration={2.7} />
          <FloatingIcon Icon={Lightbulb} delay={1} duration={3.1} />
          <FloatingIcon Icon={TrendingUp} delay={1.2} duration={2.9} />
        </div>
      )}

      {/* Main button */}
      <motion.button
        ref={buttonRef}
        className={`
          group relative overflow-hidden rounded-2xl font-bold
          ${config.size.padding} ${config.size.text} ${config.size.minHeight}
          bg-gradient-to-r ${config.variant.bg}
          border-2 ${config.variant.border}
          ${config.variant.text}
          shadow-2xl ${config.variant.glow}
          backdrop-blur-sm
          transform-gpu
          transition-all duration-300 ease-out
          hover:scale-105 active:scale-95
          focus:outline-none focus:ring-4 focus:ring-purple-500/50
          ${className}
        `}
        style={{
          transform: `translate(${magneticOffset.x}px, ${magneticOffset.y}px) scale(${isPressed ? 0.95 : 1})`,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onClick={handleClick}
        whileHover={{ 
          boxShadow: "0 25px 50px -12px rgba(139, 92, 246, 0.5)",
          y: -5
        }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%', skewX: 45 }}
          animate={isHovered ? { x: '200%' } : { x: '-100%' }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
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
                width: 300, 
                height: 300, 
                opacity: 0 
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          ))}
        </AnimatePresence>

        {/* Particle burst effects */}
        <AnimatePresence>
          {particles.map(particle => (
            <motion.div
              key={particle.id}
              className="absolute w-2 h-2 bg-white/60 rounded-full"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`
              }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{
                scale: [0, 1, 0],
                opacity: [1, 1, 0],
                x: [0, (Math.random() - 0.5) * 200],
                y: [0, (Math.random() - 0.5) * 200],
                rotate: [0, 360]
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.5,
                delay: particle.delay,
                ease: "easeOut"
              }}
            />
          ))}
        </AnimatePresence>

        {/* Content container */}
        <div className={`relative z-10 flex items-center justify-center ${config.size.spacing}`}>
          {/* Main icon with rotation */}
          <motion.div
            animate={isHovered ? { rotate: 360, scale: 1.1 } : { rotate: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <MainIcon className={`${config.size.icon} flex-shrink-0`} />
          </motion.div>

          {/* Text content */}
          <motion.span
            className="relative"
            animate={isHovered ? { x: 5 } : { x: 0 }}
            transition={{ duration: 0.3 }}
          >
            Get Custom Quote
            
            {/* Typing effect underline */}
            <motion.div
              className="absolute bottom-0 left-0 h-0.5 bg-white/60"
              initial={{ width: 0 }}
              animate={isHovered ? { width: '100%' } : { width: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            />
          </motion.span>

          {/* Arrow icon */}
          <motion.div
            animate={isHovered ? { x: 8, opacity: 1 } : { x: 0, opacity: 0.7 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowRight className={`${config.size.icon} flex-shrink-0`} />
          </motion.div>
        </div>

        {/* Glowing orbs */}
        <motion.div
          className="absolute top-1/2 left-4 w-2 h-2 bg-white/60 rounded-full blur-sm"
          animate={isHovered ? {
            scale: [1, 1.5, 1],
            opacity: [0.6, 1, 0.6],
            x: [0, 10, 0]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        <motion.div
          className="absolute top-1/4 right-8 w-1.5 h-1.5 bg-white/40 rounded-full blur-sm"
          animate={isHovered ? {
            scale: [1, 2, 1],
            opacity: [0.4, 0.8, 0.4],
            y: [0, -5, 0]
          } : {}}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
        />

        <motion.div
          className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-white/50 rounded-full blur-sm"
          animate={isHovered ? {
            scale: [1, 2.5, 1],
            opacity: [0.5, 1, 0.5],
            rotate: [0, 180, 360]
          } : {}}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        />

        {/* Border glow effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 border-white/20"
          animate={isHovered ? {
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.02, 1]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Corner sparkles */}
        <motion.div
          className="absolute top-2 right-2"
          animate={isHovered ? {
            rotate: [0, 180, 360],
            scale: [0, 1, 0]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className="h-3 w-3 text-white/60" />
        </motion.div>

        <motion.div
          className="absolute bottom-2 left-2"
          animate={isHovered ? {
            rotate: [360, 180, 0],
            scale: [0, 1, 0]
          } : {}}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        >
          <Zap className="h-3 w-3 text-white/60" />
        </motion.div>
      </motion.button>

      {/* Floating price hint */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-3 py-1 rounded-lg text-sm backdrop-blur-sm border border-white/20"
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-2">
              <Gift className="h-3 w-3 text-yellow-400" />
              <span>Free • Instant • Professional</span>
            </div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mouse follower cursor hint */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute pointer-events-none z-50"
            style={{
              left: magneticOffset.x + 50,
              top: magneticOffset.y + 50
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <MousePointer className="h-4 w-4 text-white/60" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}