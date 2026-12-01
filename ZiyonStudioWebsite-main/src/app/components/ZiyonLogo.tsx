import { motion } from 'motion/react';

interface ZiyonLogoProps {
  className?: string;
  animated?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export function ZiyonLogo({ className = '', animated = true, size = 'md', showText = true }: ZiyonLogoProps) {
  const sizeClasses = {
    sm: showText ? 'h-10' : 'w-10 h-10',
    md: showText ? 'h-14' : 'w-14 h-14', 
    lg: showText ? 'h-20' : 'w-20 h-20',
    xl: showText ? 'h-28' : 'w-28 h-28'
  };

  const logoVariants = {
    initial: { 
      opacity: 0,
      y: -10
    },
    animate: { 
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const iconVariants = {
    initial: { 
      scale: 0.8,
      rotate: -5
    },
    animate: { 
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const glowVariants = {
    animate: {
      opacity: [0.5, 0.8, 0.5],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div
      className={`${sizeClasses[size]} ${className} ${showText ? 'flex items-center gap-3' : ''} relative cursor-pointer`}
      variants={animated ? logoVariants : {}}
      initial={animated ? "initial" : undefined}
      animate={animated ? "animate" : undefined}
      whileHover={animated ? "hover" : undefined}
    >
      {/* Logo Icon */}
      <motion.div 
        className={`relative ${showText ? 'w-12 h-12' : 'w-full h-full'} flex-shrink-0`}
        variants={animated ? iconVariants : {}}
      >
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Glow Effect */}
          {animated && (
            <motion.circle
              cx="60"
              cy="60"
              r="50"
              fill="url(#logoGlow)"
              variants={glowVariants}
              animate="animate"
              style={{ filter: 'blur(10px)' }}
            />
          )}
          
          {/* Main Background - Modern Square with Rounded Corners */}
          <rect
            x="15"
            y="15"
            width="90"
            height="90"
            rx="20"
            fill="url(#mainGradient)"
          />
          
          {/* Accent Border */}
          <rect
            x="15"
            y="15"
            width="90"
            height="90"
            rx="20"
            fill="none"
            stroke="url(#borderGradient)"
            strokeWidth="2"
          />
          
          {/* Modern "Z" Design */}
          <g>
            {/* Top bar of Z */}
            <motion.path
              d="M35 40 L85 40 L85 48 L52 48"
              stroke="url(#zGradient)"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              initial={animated ? { pathLength: 0 } : undefined}
              animate={animated ? { pathLength: 1 } : undefined}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            
            {/* Diagonal of Z */}
            <motion.path
              d="M80 48 L40 72"
              stroke="url(#zGradient)"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              initial={animated ? { pathLength: 0 } : undefined}
              animate={animated ? { pathLength: 1 } : undefined}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
            
            {/* Bottom bar of Z */}
            <motion.path
              d="M35 72 L85 72 L85 80 L35 80 Z"
              fill="url(#zGradient)"
              initial={animated ? { opacity: 0 } : undefined}
              animate={animated ? { opacity: 1 } : undefined}
              transition={{ duration: 0.6, delay: 0.6 }}
            />
          </g>
          
          {/* Decorative Sparkle Elements */}
          <motion.circle
            cx="95"
            cy="25"
            r="3"
            fill="#14B8A6"
            initial={animated ? { scale: 0 } : undefined}
            animate={animated ? { scale: 1 } : undefined}
            transition={{ duration: 0.4, delay: 0.8 }}
          />
          
          <motion.circle
            cx="25"
            cy="95"
            r="3"
            fill="#FF7A59"
            initial={animated ? { scale: 0 } : undefined}
            animate={animated ? { scale: 1 } : undefined}
            transition={{ duration: 0.4, delay: 0.9 }}
          />
          
          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="mainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0D9488" />
              <stop offset="50%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#2DD4BF" />
            </linearGradient>
            
            <linearGradient id="borderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="50%" stopColor="#FF7A59" />
              <stop offset="100%" stopColor="#14B8A6" />
            </linearGradient>
            
            <linearGradient id="zGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#F0FDFA" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
            
            <radialGradient id="logoGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Logo Text */}
      {showText && (
        <motion.div
          initial={animated ? { opacity: 0, x: -10 } : undefined}
          animate={animated ? { opacity: 1, x: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col justify-center"
        >
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">
              Ziyon
            </span>
            <span className="text-2xl font-bold text-gray-800">
              Studio
            </span>
          </div>
          <div className="text-[10px] font-medium text-gray-500 tracking-wider uppercase -mt-0.5">
            Design & Education
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
