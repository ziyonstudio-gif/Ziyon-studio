import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { 
  Calculator, 
  Sparkles, 
  Zap, 
  Crown, 
  Star, 
  Rocket, 
  Wand2,
  ArrowRight,
  Heart,
  Diamond,
  Gem,
  Palette,
  Target,
  TrendingUp,
  Lightbulb,
  Gift,
  MousePointer2,
  Volume2,
  Waves,
  Activity
} from 'lucide-react';

interface MegaQuoteButtonProps {
  onQuoteClick: () => void;
  className?: string;
}

export function MegaQuoteButton({ onQuoteClick, className = '' }: MegaQuoteButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [morphPhase, setMorphPhase] = useState(0);
  const [soundWaves, setSoundWaves] = useState<Array<{ id: number; intensity: number }>>([]);
  const [particleField, setParticleField] = useState<Array<{ 
    id: number; 
    x: number; 
    y: number; 
    vx: number; 
    vy: number; 
    life: number;
    color: string;
  }>>([]);
  
  const buttonRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 25, stiffness: 150 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 150 });

  // Color schemes for different phases
  const colorSchemes = [
    { from: 'from-purple-500', via: 'via-indigo-600', to: 'to-blue-600', accent: 'text-blue-300' },
    { from: 'from-yellow-500', via: 'via-orange-500', to: 'to-red-500', accent: 'text-red-300' },
    { from: 'from-green-500', via: 'via-emerald-500', to: 'to-teal-500', accent: 'text-teal-300' },
    { from: 'from-pink-500', via: 'via-rose-500', to: 'to-red-500', accent: 'text-rose-300' },
    { from: 'from-indigo-500', via: 'via-purple-500', to: 'to-pink-500', accent: 'text-pink-300' }
  ];

  const currentScheme = colorSchemes[morphPhase];

  // Advanced mouse tracking
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    mouseX.set((e.clientX - centerX) * 0.1);
    mouseY.set((e.clientY - centerY) * 0.1);
  }, [mouseX, mouseY]);

  // Sound wave visual effect
  const createSoundWaves = useCallback(() => {
    const waves = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      intensity: Math.random() * 0.8 + 0.2
    }));
    
    setSoundWaves(waves);
    
    setTimeout(() => {
      setSoundWaves([]);
    }, 1000);
  }, []);

  // Advanced particle system
  const updateParticleField = useCallback(() => {
    if (!isHovered) return;
    
    setParticleField(prev => {
      // Add new particles
      const newParticles = Array.from({ length: 3 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 300,
        y: Math.random() * 200,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        life: 1,
        color: ['#FFD700', '#FF0000', '#00FFFF', '#FF00FF', '#00FF00'][Math.floor(Math.random() * 5)]
      }));
      
      // Update existing particles
      const updatedParticles = prev
        .map(particle => ({
          ...particle,
          x: particle.x + particle.vx,
          y: particle.y + particle.vy,
          life: particle.life - 0.02,
          vx: particle.vx * 0.99,
          vy: particle.vy * 0.99
        }))
        .filter(particle => particle.life > 0 && particle.x > -50 && particle.x < 350 && particle.y > -50 && particle.y < 250);
      
      return [...updatedParticles, ...newParticles].slice(0, 50); // Limit particles
    });
  }, [isHovered]);

  // Morph through different phases
  useEffect(() => {
    if (!isHovered) return;
    
    const interval = setInterval(() => {
      setMorphPhase(prev => (prev + 1) % colorSchemes.length);
    }, 2000);
    
    return () => clearInterval(interval);
  }, [isHovered, colorSchemes.length]);

  // Particle animation loop
  useEffect(() => {
    if (!isHovered) return;
    
    const interval = setInterval(updateParticleField, 100);
    return () => clearInterval(interval);
  }, [isHovered, updateParticleField]);

  // Enhanced click handler
  const handleClick = async () => {
    setIsPressed(true);
    setIsLoading(true);
    createSoundWaves();
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setIsLoading(false);
    setIsPressed(false);
    onQuoteClick();
  };

  // Floating elements array
  const floatingElements = [
    { Icon: Sparkles, delay: 0, color: 'text-yellow-400' },
    { Icon: Star, delay: 0.2, color: 'text-blue-400' },
    { Icon: Diamond, delay: 0.4, color: 'text-purple-400' },
    { Icon: Gem, delay: 0.6, color: 'text-pink-400' },
    { Icon: Crown, delay: 0.8, color: 'text-yellow-400' },
    { Icon: Heart, delay: 1.0, color: 'text-red-400' },
    { Icon: Target, delay: 1.2, color: 'text-green-400' },
    { Icon: Lightbulb, delay: 1.4, color: 'text-orange-400' }
  ];

  return (
    <div className="relative inline-block perspective-1000">
      {/* Particle field background */}
      <div className="absolute inset-0 w-[300px] h-[200px] -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 pointer-events-none">
        <AnimatePresence>
          {particleField.map(particle => (
            <motion.div
              key={particle.id}
              className="absolute w-1 h-1 rounded-full"
              style={{
                backgroundColor: particle.color,
                boxShadow: `0 0 6px ${particle.color}`
              }}
              initial={{ 
                x: particle.x, 
                y: particle.y, 
                opacity: particle.life,
                scale: 0 
              }}
              animate={{ 
                x: particle.x, 
                y: particle.y, 
                opacity: particle.life,
                scale: [0, 1, 0]
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Floating decorative elements */}
      {isHovered && (
        <div className="absolute inset-0 w-[400px] h-[300px] -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 pointer-events-none">
          {floatingElements.map(({ Icon, delay, color }, index) => (
            <motion.div
              key={index}
              className={`absolute ${color}`}
              initial={{ 
                opacity: 0,
                scale: 0,
                x: Math.cos(index * 45) * 80,
                y: Math.sin(index * 45) * 80,
                rotate: 0
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                x: [
                  Math.cos(index * 45) * 80,
                  Math.cos(index * 45 + 90) * 150,
                  Math.cos(index * 45 + 180) * 200
                ],
                y: [
                  Math.sin(index * 45) * 80,
                  Math.sin(index * 45 + 90) * 150,
                  Math.sin(index * 45 + 180) * 200
                ],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: 4,
                delay,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Icon className="h-6 w-6" />
            </motion.div>
          ))}
        </div>
      )}

      {/* Main button container */}
      <motion.div
        ref={buttonRef}
        className="relative cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setParticleField([]);
          mouseX.set(0);
          mouseY.set(0);
        }}
        style={{ x: springX, y: springY }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Sound waves visualization */}
        <AnimatePresence>
          {soundWaves.map((wave, index) => (
            <motion.div
              key={wave.id}
              className="absolute inset-0 border-2 border-white/20 rounded-3xl"
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ 
                scale: [1, 2, 3],
                opacity: [0.6, 0.3, 0]
              }}
              transition={{ 
                duration: 1,
                delay: index * 0.1,
                ease: "easeOut"
              }}
            />
          ))}
        </AnimatePresence>

        {/* Main button */}
        <motion.button
          className={`
            group relative overflow-hidden rounded-3xl
            px-12 py-6 min-h-[80px]
            font-bold text-xl text-white
            bg-gradient-to-r ${currentScheme.from} ${currentScheme.via} ${currentScheme.to}
            border-2 border-white/30
            shadow-2xl backdrop-blur-sm
            transition-all duration-500 ease-out
            focus:outline-none focus:ring-4 focus:ring-purple-500/50
            transform-gpu
            ${className}
          `}
          onClick={handleClick}
          disabled={isLoading}
          style={{
            background: isLoading ? 'linear-gradient(45deg, #6366f1, #8b5cf6, #a855f7, #c084fc)' : undefined,
            backgroundSize: isLoading ? '400% 400%' : undefined,
            animation: isLoading ? 'gradientShift 2s ease infinite' : undefined
          }}
        >
          {/* Morphing background layers */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/20 to-white/10"
            animate={{
              x: isHovered ? ['-100%', '100%', '200%'] : '-100%',
              skewX: [0, 15, 0]
            }}
            transition={{ 
              duration: 2, 
              repeat: isHovered ? Infinity : 0,
              repeatDelay: 1 
            }}
          />

          {/* Geometric patterns */}
          <div className="absolute inset-0 opacity-20">
            <motion.div
              className="absolute top-4 left-4 w-8 h-8 border-2 border-white rounded-lg"
              animate={isHovered ? {
                rotate: [0, 90, 180, 270, 360],
                scale: [1, 1.2, 1]
              } : {}}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-4 right-4 w-6 h-6 bg-white rounded-full"
              animate={isHovered ? {
                scale: [1, 1.5, 1],
                opacity: [0.2, 0.6, 0.2]
              } : {}}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
            <motion.div
              className="absolute top-8 right-8 w-4 h-4 border-2 border-white transform rotate-45"
              animate={isHovered ? {
                rotate: [45, 135, 225, 315, 405],
                y: [0, -10, 0]
              } : {}}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            />
          </div>

          {/* Content container */}
          <div className="relative z-10 flex items-center justify-center gap-4">
            {/* Dynamic icon */}
            <motion.div
              className="relative"
              animate={isLoading ? {
                rotate: 360,
                scale: [1, 1.2, 1]
              } : isHovered ? {
                rotate: [0, 15, -15, 0],
                scale: [1, 1.1, 1]
              } : {}}
              transition={{ 
                duration: isLoading ? 2 : 1, 
                repeat: isLoading ? Infinity : (isHovered ? Infinity : 0),
                ease: "easeInOut"
              }}
            >
              {isLoading ? (
                <Activity className="h-8 w-8" />
              ) : (
                <Calculator className="h-8 w-8" />
              )}
              
              {/* Icon glow */}
              <motion.div
                className="absolute inset-0 bg-white/30 rounded-full blur-md"
                animate={isHovered ? {
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.7, 0.3]
                } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>

            {/* Text with typing effect */}
            <motion.div className="flex flex-col items-start">
              <motion.span
                className="text-xl font-bold"
                animate={isHovered ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {isLoading ? 'Processing Magic...' : 'Get Custom Quote'}
              </motion.span>
              
              {/* Subtitle */}
              <motion.span
                className={`text-sm opacity-80 ${currentScheme.accent}`}
                initial={{ width: 0, opacity: 0 }}
                animate={isHovered ? { width: 'auto', opacity: 0.8 } : { width: 0, opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Professional • Instant • Free
              </motion.span>
            </motion.div>

            {/* Animated arrow */}
            <motion.div
              animate={isLoading ? {
                x: [0, 10, 0],
                opacity: [1, 0.5, 1]
              } : isHovered ? {
                x: [0, 8, 0],
                rotate: [0, 15, 0]
              } : {}}
              transition={{ 
                duration: isLoading ? 1 : 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <ArrowRight className="h-6 w-6" />
            </motion.div>
          </div>

          {/* Progress loader */}
          {isLoading && (
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-white/60 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          )}

          {/* Corner decorations */}
          <motion.div
            className="absolute top-2 left-2"
            animate={isHovered ? {
              rotate: [0, 360],
              scale: [0, 1, 0]
            } : {}}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="h-4 w-4 text-white/60" />
          </motion.div>

          <motion.div
            className="absolute top-2 right-2"
            animate={isHovered ? {
              rotate: [360, 0],
              scale: [0, 1, 0]
            } : {}}
            transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
          >
            <Zap className="h-4 w-4 text-white/60" />
          </motion.div>

          {/* Pulse ring effects */}
          <motion.div
            className="absolute inset-0 border-2 border-white/10 rounded-3xl"
            animate={isHovered ? {
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.3, 0.1]
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />

          <motion.div
            className="absolute inset-0 border border-white/5 rounded-3xl"
            animate={isHovered ? {
              scale: [1, 1.2, 1],
              opacity: [0.05, 0.2, 0.05]
            } : {}}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          />
        </motion.button>

        {/* Floating tooltip */}
        <AnimatePresence>
          {isHovered && !isLoading && (
            <motion.div
              className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-black/90 text-white px-4 py-2 rounded-2xl text-sm backdrop-blur-md border border-white/20"
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-2">
                <Volume2 className="h-4 w-4 text-blue-400" />
                <span>Click for instant quote magic!</span>
                <Waves className="h-4 w-4 text-purple-400" />
              </div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success state */}
        <AnimatePresence>
          {isPressed && !isLoading && (
            <motion.div
              className="absolute inset-0 bg-green-500/20 rounded-3xl border-2 border-green-400/50"
              initial={{ scale: 1, opacity: 0 }}
              animate={{ scale: 1.05, opacity: 1 }}
              exit={{ scale: 1, opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}