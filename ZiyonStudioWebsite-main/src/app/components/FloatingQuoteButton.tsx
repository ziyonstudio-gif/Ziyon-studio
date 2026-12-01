import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';
import { 
  Calculator, 
  X, 
  Sparkles, 
  ArrowRight,
  MessageCircle,
  Zap,
  DollarSign,
  Clock,
  CheckCircle,
  Star,
  Rocket,
  Brain,
  Palette,
  Target
} from 'lucide-react';

interface FloatingQuoteButtonProps {
  onQuoteClick: () => void;
  show?: boolean;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

export function FloatingQuoteButton({ 
  onQuoteClick, 
  show = true,
  position = 'bottom-right'
}: FloatingQuoteButtonProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [currentFeature, setCurrentFeature] = useState(0);
  const [showParticles, setShowParticles] = useState(false);

  // Features to highlight
  const features = [
    { icon: Clock, text: "Instant Quote", color: "from-blue-500 to-cyan-500" },
    { icon: DollarSign, text: "Free Estimate", color: "from-green-500 to-emerald-500" },
    { icon: Rocket, text: "Fast Delivery", color: "from-purple-500 to-pink-500" },
    { icon: Star, text: "Premium Quality", color: "from-yellow-500 to-orange-500" }
  ];

  // Auto-pulse effect every 5 seconds
  useEffect(() => {
    if (!show) return;
    
    const interval = setInterval(() => {
      setPulseCount(prev => prev + 1);
      setCurrentFeature(prev => (prev + 1) % features.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [show]);

  // Particle effect on hover
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isHovered) {
      setShowParticles(true);
      timeout = setTimeout(() => setShowParticles(false), 2000);
    }
    return () => clearTimeout(timeout);
  }, [isHovered]);

  // Position classes
  const positionClasses = {
    'bottom-right': 'bottom-6 right-6',
    'bottom-left': 'bottom-6 left-6',
    'top-right': 'top-6 right-6',
    'top-left': 'top-6 left-6'
  };

  const handleMainClick = () => {
    // Show enhanced feedback toast
    toast.success("🎯 Quote Calculator Activated!", {
      description: "Professional quotation system loading...",
      duration: 1500,
    });
    

    
    // Direct navigation on click
    onQuoteClick();
    setIsExpanded(false);
  };

  const handleExpandToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className={`fixed ${positionClasses[position]} z-50 group`}
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0, rotate: 180 }}
          transition={{ 
            type: "spring", 
            stiffness: 200, 
            damping: 20,
            duration: 0.5
          }}
        >
          {/* Tooltip */}
          <AnimatePresence>
            {isHovered && !isExpanded && (
              <motion.div
                className="absolute bottom-18 right-0 bg-black/90 text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap backdrop-blur-sm shadow-lg border border-white/20"
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                Generate Quote
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90" />
              </motion.div>
            )}
          </AnimatePresence>
          {/* Enhanced Expanded Menu */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                className="absolute bottom-16 right-0 bg-gradient-to-br from-white/95 via-white/90 to-purple-50/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-purple-200/50 p-6 min-w-[280px] max-w-[320px]"
                initial={{ opacity: 0, y: 20, scale: 0.8, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, y: 20, scale: 0.8, rotateX: -15 }}
                transition={{ duration: 0.3, type: "spring", damping: 20 }}
                style={{ perspective: "1000px" }}
              >
                {/* Header with animated icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <motion.div
                      className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="h-4 w-4 text-white" />
                    </motion.div>
                    <span className="text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                      Get Your Quote
                    </span>
                  </div>
                  
                  <motion.button
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200"
                    onClick={() => setIsExpanded(false)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="h-4 w-4 text-gray-600" />
                  </motion.button>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <motion.div
                        key={index}
                        className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-white/40 hover:bg-white/80 transition-all duration-200"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -2 }}
                      >
                        <motion.div
                          className={`w-8 h-8 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center`}
                          animate={currentFeature === index ? { 
                            scale: [1, 1.2, 1],
                            rotate: [0, 360]
                          } : {}}
                          transition={{ duration: 0.6 }}
                        >
                          <Icon className="h-4 w-4 text-white" />
                        </motion.div>
                        <span className="text-xs font-medium text-gray-700 text-center leading-tight">
                          {feature.text}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Description */}
                <motion.div
                  className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-3 mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <p className="text-sm text-gray-700 text-center font-medium">
                    💡 Get a <span className="text-purple-600 font-bold">free instant quote</span> for your project in just 2 minutes!
                  </p>
                </motion.div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <motion.button
                    className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-600 hover:via-orange-600 hover:to-red-600 text-white px-4 py-3 rounded-xl font-bold hover:shadow-xl hover:shadow-amber-500/40 transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group border-2 border-white/30 shadow-lg"
                    onClick={() => {
                      // Enhanced feedback
                      toast.success("🚀 Launching Quote Calculator!", {
                        description: "Taking you to the professional quote page...",
                        duration: 1500,
                      });
                      
                      onQuoteClick();
                      setIsExpanded(false);
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    {/* Enhanced Shimmer effect - behind content */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent z-0"
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.5 }}
                    />
                    
                    {/* Subtle pulsing background - behind content */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-amber-400/5 to-red-400/5 rounded-xl z-0"
                      animate={{ opacity: [0.2, 0.4, 0.2] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    
                    {/* Content container with high z-index */}
                    <div className="relative z-20 flex items-center justify-center gap-3 w-full">
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="flex-shrink-0"
                      >
                        <Calculator className="h-6 w-6 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" />
                      </motion.div>
                      
                      <span className="text-lg font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] text-center flex-1">
                        🎯 Start Your Quote
                      </span>
                      
                      <motion.div
                        animate={{ x: [0, 6, 0], scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                        className="flex-shrink-0"
                      >
                        <ArrowRight className="h-6 w-6 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" />
                      </motion.div>
                    </div>
                  </motion.button>

                  <motion.div
                    className="flex items-center justify-center gap-1 text-xs text-gray-600 font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <CheckCircle className="h-3 w-3 text-green-600" />
                    <span>No commitment required</span>
                  </motion.div>
                </div>
                
                {/* Enhanced Pointer */}
                <div className="absolute bottom-[-8px] right-8 w-4 h-4 bg-gradient-to-br from-white/95 via-white/90 to-purple-50/95 border-r border-b border-purple-200/50 transform rotate-45" />
                
                {/* Glowing edge */}
                <motion.div
                  className="absolute inset-0 rounded-3xl border border-purple-300/30"
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(147, 51, 234, 0)",
                      "0 0 0 4px rgba(147, 51, 234, 0.1)",
                      "0 0 0 0 rgba(147, 51, 234, 0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Enhanced Main FAB */}
          <motion.button
            className="w-16 h-16 bg-gradient-to-br from-amber-500 via-orange-500 via-red-500 to-red-600 text-white rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-500 flex items-center justify-center group relative overflow-hidden border-2 border-white/20"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleMainClick}
            whileHover={{ 
              scale: 1.15,
              rotate: 8,
              boxShadow: "0 20px 50px rgba(245, 158, 11, 0.6)"
            }}
            whileTap={{ scale: 0.95, rotate: -5 }}
            animate={pulseCount > 0 ? {
              scale: [1, 1.3, 1],
              rotate: [0, 15, -15, 0],
              boxShadow: [
                "0 10px 30px rgba(245, 158, 11, 0.4)",
                "0 20px 60px rgba(245, 158, 11, 0.8)",
                "0 10px 30px rgba(245, 158, 11, 0.4)"
              ]
            } : {}}
            transition={pulseCount > 0 ? {
              duration: 0.8,
              ease: "easeInOut"
            } : {
              duration: 0.3,
              type: "spring",
              damping: 15
            }}
            onAnimationComplete={() => {
              if (pulseCount > 0) {
                setPulseCount(0);
              }
            }}
          >
            {/* Multi-layer background effects */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-2xl"
              initial={{ x: '-100%', skewX: 45 }}
              animate={isHovered ? { x: '200%' } : { x: '-100%' }}
              transition={{ duration: 1, repeat: isHovered ? Infinity : 0, repeatDelay: 0.8 }}
            />

            {/* Rotating background gradient */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-transparent to-blue-500/20 rounded-2xl"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />

            {/* Icon with enhanced animations */}
            <motion.div
              className="relative z-10"
              animate={isExpanded ? {
                rotate: 135,
                scale: 0.9
              } : isHovered ? {
                rotate: [0, 15, -15, 0],
                scale: [1, 1.2, 1],
                y: [0, -2, 0]
              } : {
                rotate: 0,
                scale: 1,
                y: 0
              }}
              transition={{ 
                duration: isExpanded ? 0.3 : 2, 
                repeat: isHovered && !isExpanded ? Infinity : 0,
                type: "spring",
                damping: 10
              }}
            >
              {isExpanded ? (
                <X className="h-7 w-7" />
              ) : (
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Calculator className="h-7 w-7" />
                </motion.div>
              )}
            </motion.div>

            {/* Multiple pulse rings */}
            <motion.div
              className="absolute inset-0 border-2 border-white/40 rounded-2xl"
              animate={isHovered ? {
                scale: [1, 1.4, 1],
                opacity: [0.4, 0, 0.4],
                rotate: [0, 360]
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 border-2 border-purple-300/60 rounded-2xl"
              animate={isHovered ? {
                scale: [1, 1.2, 1],
                opacity: [0.6, 0, 0.6],
                rotate: [0, -360]
              } : {}}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            />

            {/* Floating particles */}
            <AnimatePresence>
              {showParticles && (
                <>
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-white rounded-full"
                      style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1.5, 0],
                        x: [0, (Math.random() - 0.5) * 40],
                        y: [0, (Math.random() - 0.5) * 40],
                        rotate: [0, 360]
                      }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{
                        duration: 2,
                        delay: i * 0.1,
                        ease: "easeOut"
                      }}
                    />
                  ))}
                </>
              )}
            </AnimatePresence>

            {/* Enhanced corner sparkles */}
            <AnimatePresence>
              {isHovered && (
                <>
                  <motion.div
                    className="absolute top-2 right-2"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      scale: [0, 1.2, 0],
                      rotate: [0, 180, 360]
                    }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Sparkles className="h-3 w-3 text-yellow-300" />
                  </motion.div>
                  <motion.div
                    className="absolute bottom-2 left-2"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
                      rotate: [0, -180, -360]
                    }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                  >
                    <Zap className="h-3 w-3 text-blue-300" />
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Enhanced notification badge */}
          <AnimatePresence>
            {!isExpanded && (
              <motion.div
                className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-lg"
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0, rotate: 180 }}
                transition={{ delay: 3, type: "spring", damping: 15 }}
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.3, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="h-3 w-3" />
                </motion.div>
                
                {/* Badge pulse ring */}
                <motion.div
                  className="absolute inset-0 border-2 border-red-400 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.8, 0, 0.8]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Enhanced ripple effects on click */}
          <AnimatePresence>
            {isExpanded && (
              <>
                <motion.div
                  className="absolute inset-0 border-2 border-purple-400 rounded-2xl"
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                <motion.div
                  className="absolute inset-0 border-2 border-blue-400 rounded-2xl"
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{ scale: 2, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
                />
                <motion.div
                  className="absolute inset-0 bg-purple-400/20 rounded-2xl"
                  initial={{ scale: 0.8, opacity: 0.8 }}
                  animate={{ scale: 1.8, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
                />
              </>
            )}
          </AnimatePresence>

          {/* Orbital rings */}
          <motion.div
            className="absolute inset-0 border border-white/20 rounded-2xl"
            style={{ width: '120%', height: '120%', left: '-10%', top: '-10%' }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-0 border border-purple-300/30 rounded-2xl"
            style={{ width: '140%', height: '140%', left: '-20%', top: '-20%' }}
            animate={{ rotate: [0, -360] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />

          {/* Small expand indicator button */}
          <motion.button
            className="absolute -bottom-2 -left-2 w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center text-xs z-10"
            onClick={handleExpandToggle}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
          >
            <motion.div
              animate={isExpanded ? { rotate: 45 } : { rotate: 0 }}
              transition={{ duration: 0.2 }}
            >
              {isExpanded ? <X className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />}
            </motion.div>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Enhanced Sticky header version
export function StickyQuoteButton({ 
  onQuoteClick, 
  show = true
}: { 
  onQuoteClick: () => void; 
  show?: boolean;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setIsVisible(scrolled > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && isVisible && (
        <motion.div
          className="fixed top-4 right-4 z-50"
          initial={{ opacity: 0, y: -20, x: 20, rotate: -10 }}
          animate={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
          exit={{ opacity: 0, y: -20, x: 20, rotate: 10 }}
          transition={{ duration: 0.4, type: "spring", damping: 20 }}
        >
          <motion.button
            className="bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 text-white px-5 py-3 rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-500 flex items-center gap-3 text-sm font-semibold backdrop-blur-lg border border-white/30 relative overflow-hidden group"
            onClick={onQuoteClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ 
              scale: 1.05,
              y: -2,
              boxShadow: "0 12px 30px rgba(139, 92, 246, 0.5)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Background shimmer */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: "-100%" }}
              animate={isHovered ? { x: "100%" } : { x: "-100%" }}
              transition={{ duration: 0.8, repeat: isHovered ? Infinity : 0, repeatDelay: 1 }}
            />

            {/* Icon */}
            <motion.div
              animate={isHovered ? {
                rotate: [0, 10, -10, 0],
                scale: [1, 1.2, 1]
              } : {
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: isHovered ? 0.6 : 2, 
                repeat: Infinity 
              }}
              className="relative z-10"
            >
              <Calculator className="h-5 w-5" />
            </motion.div>

            {/* Text */}
            <span className="relative z-10">Quick Quote</span>

            {/* Arrow */}
            <motion.div
              animate={isHovered ? {
                x: [0, 3, 0],
                scale: [1, 1.1, 1]
              } : {
                x: [0, 2, 0]
              }}
              transition={{ 
                duration: isHovered ? 0.4 : 1.5, 
                repeat: Infinity 
              }}
              className="relative z-10"
            >
              <ArrowRight className="h-4 w-4" />
            </motion.div>

            {/* Pulse ring */}
            <motion.div
              className="absolute inset-0 border-2 border-white/40 rounded-2xl"
              animate={isHovered ? {
                scale: [1, 1.1, 1],
                opacity: [0.4, 0, 0.4]
              } : {}}
              transition={{ duration: 1.5, repeat: Infinity }}
            />

            {/* Sparkle effect */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  className="absolute top-1 right-1"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: [0, 180]
                  }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Sparkles className="h-3 w-3 text-yellow-300" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}