import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Sparkles, Target, Trophy, Zap, Star, Award, Crown } from 'lucide-react';
import { useState } from 'react';

interface GatewayLandingProps {
  onPathSelect: (path: 'institute' | 'studio') => void;
}

export function GatewayLanding({ onPathSelect }: GatewayLandingProps) {
  const [hoveredSide, setHoveredSide] = useState<'institute' | 'studio' | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedPath, setSelectedPath] = useState<'institute' | 'studio' | null>(null);

  const handleSelect = (path: 'institute' | 'studio') => {
    setSelectedPath(path);
    setIsTransitioning(true);
    
    // Delay the actual navigation to allow for the cinematic transition
    setTimeout(() => {
      onPathSelect(path);
    }, 2000);
  };

  // Animated floating icons for Institute background
  const InstituteIcons = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Grid lines - wireframe style */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(20, 184, 166, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(20, 184, 166, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
        animate={{
          x: hoveredSide === 'institute' ? [0, 30, 0] : 0,
          y: hoveredSide === 'institute' ? [0, 30, 0] : 0,
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating UI elements */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`ui-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: hoveredSide === 'institute' ? [0.3, 0.8, 0.3] : [0.1, 0.3, 0.1],
            scale: hoveredSide === 'institute' ? [1, 1.2, 1] : [1, 1.1, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          {i % 4 === 0 && <Target className="w-6 h-6 text-teal-500" />}
          {i % 4 === 1 && <Trophy className="w-6 h-6 text-teal-400" />}
          {i % 4 === 2 && <Star className="w-5 h-5 text-cyan-500" />}
          {i % 4 === 3 && <Award className="w-6 h-6 text-teal-600" />}
        </motion.div>
      ))}

      {/* Cursor trail effect */}
      {hoveredSide === 'institute' && (
        <>
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`cursor-${i}`}
              className="absolute w-3 h-3 bg-teal-400 rounded-full"
              style={{
                left: '50%',
                top: '50%',
              }}
              animate={{
                x: [0, Math.random() * 200 - 100],
                y: [0, Math.random() * 200 - 100],
                opacity: [0.6, 0],
                scale: [1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </>
      )}
    </div>
  );

  // Animated portfolio previews for Studio background
  const StudioBackground = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Dark textured background */}
      <motion.div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            radial-gradient(circle at 30% 40%, rgba(212, 175, 55, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 70% 60%, rgba(255, 215, 0, 0.1) 0%, transparent 50%)
          `
        }}
        animate={{
          backgroundPosition: hoveredSide === 'studio' ? ['0% 0%', '100% 100%', '0% 0%'] : '0% 0%',
        }}
        transition={{ duration: 15, repeat: Infinity }}
      />

      {/* Elegant typography strokes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`typo-${i}`}
          className="absolute text-6xl font-bold opacity-5"
          style={{
            fontFamily: 'Playfair Display, serif',
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 30}%`,
            color: '#D4AF37',
          }}
          animate={{
            y: hoveredSide === 'studio' ? [0, -30, 0] : [0, -15, 0],
            opacity: hoveredSide === 'studio' ? [0.05, 0.15, 0.05] : [0.03, 0.08, 0.03],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        >
          A
        </motion.div>
      ))}

      {/* Floating sparkles */}
      {hoveredSide === 'studio' && (
        <>
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={`sparkle-${i}`}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -50, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
            </motion.div>
          ))}
        </>
      )}
    </div>
  );

  // Cinematic transition overlay
  const TransitionOverlay = () => (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop with motion blur effect */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: selectedPath === 'institute' 
                ? 'linear-gradient(135deg, #14B8A6, #0D9488, #06B6D4)'
                : 'linear-gradient(135deg, #D4AF37, #FFD700, #B8860B)',
            }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* Content */}
          <motion.div
            className="relative z-10 text-center text-white"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {/* Animated Icon */}
            <motion.div
              className="mb-6 flex justify-center"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 360],
              }}
              transition={{
                scale: { duration: 1.5, repeat: Infinity },
                rotate: { duration: 2, ease: "linear", repeat: Infinity },
              }}
            >
              {selectedPath === 'institute' ? (
                <GraduationCap className="w-24 h-24" strokeWidth={1.5} />
              ) : (
                <Sparkles className="w-24 h-24" strokeWidth={1.5} />
              )}
            </motion.div>

            {/* Progress indicator */}
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-2">
                {selectedPath === 'institute' ? 'Entering Learning Mode' : 'Entering Studio Mode'}
              </h2>
              <p className="text-lg opacity-90">
                Preparing your experience...
              </p>
            </motion.div>

            {/* Animated progress bar */}
            <motion.div
              className="w-64 h-2 bg-white/20 rounded-full overflow-hidden mx-auto"
              initial={{ width: 0 }}
              animate={{ width: 256 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <motion.div
                className="h-full bg-white rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 1.2, ease: "easeInOut" }}
              />
            </motion.div>

            {/* Particle effects */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                className="absolute w-2 h-2 bg-white rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                }}
                initial={{ opacity: 0 }}
                animate={{
                  x: [0, (Math.random() - 0.5) * 400],
                  y: [0, (Math.random() - 0.5) * 400],
                  opacity: [1, 0],
                  scale: [1, 0],
                }}
                transition={{
                  duration: 1.5,
                  delay: 0.5 + Math.random() * 0.5,
                  ease: "easeOut",
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="fixed inset-0 overflow-hidden bg-white">
      {/* Main Split Container */}
      <div className="relative h-full flex">
        {/* Institute Panel - Left */}
        <motion.div
          className="relative flex-1 flex items-center justify-center cursor-pointer overflow-hidden bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50"
          onMouseEnter={() => !isTransitioning && setHoveredSide('institute')}
          onMouseLeave={() => !isTransitioning && setHoveredSide(null)}
          onClick={() => !isTransitioning && handleSelect('institute')}
          animate={{
            flex: isTransitioning 
              ? (selectedPath === 'institute' ? 2 : 0)
              : (hoveredSide === 'institute' ? 1.15 : hoveredSide === 'studio' ? 0.85 : 1),
            filter: isTransitioning && selectedPath === 'studio' ? 'blur(10px)' : 'blur(0px)',
          }}
          transition={{ 
            flex: { duration: isTransitioning ? 1.2 : 0.6, ease: "easeInOut" },
            filter: { duration: 0.8 }
          }}
        >
          <InstituteIcons />

          {/* Glow effect on hover */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at center, rgba(20, 184, 166, 0.15) 0%, transparent 70%)',
            }}
            animate={{
              opacity: hoveredSide === 'institute' ? 1 : 0,
              scale: hoveredSide === 'institute' ? 1.2 : 1,
            }}
            transition={{ duration: 0.5 }}
          />

          {/* Institute Content */}
          <motion.div
            className="relative z-10 text-center px-8 md:px-16 max-w-xl"
            animate={{
              scale: hoveredSide === 'institute' ? 1.05 : 1,
              y: hoveredSide === 'institute' ? -20 : 0,
            }}
            transition={{ duration: 0.5 }}
          >
            {/* Icon badge */}
            <motion.div
              className="mb-8 flex justify-center"
              animate={{
                scale: hoveredSide === 'institute' ? [1, 1.1, 1] : 1,
                rotate: hoveredSide === 'institute' ? [0, -5, 5, 0] : 0,
              }}
              transition={{ duration: 0.6, repeat: hoveredSide === 'institute' ? Infinity : 0 }}
            >
              <div className="relative">
                {/* Outer glow ring */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full blur-2xl"
                  animate={{
                    scale: hoveredSide === 'institute' ? [1, 1.5, 1] : 1,
                    opacity: hoveredSide === 'institute' ? [0.3, 0.5, 0.3] : 0.2,
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                {/* Icon container */}
                <div className="relative bg-gradient-to-br from-teal-500 via-teal-600 to-cyan-600 p-8 rounded-3xl shadow-2xl border-4 border-teal-400/50">
                  <GraduationCap className="h-20 w-20 text-white" strokeWidth={1.5} />
                </div>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h2
              className="text-6xl md:text-7xl font-bold mb-6 text-gray-900"
              style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontWeight: 800,
                textShadow: hoveredSide === 'institute' ? '0 0 30px rgba(20, 184, 166, 0.3)' : 'none',
              }}
              animate={{
                y: hoveredSide === 'institute' ? -5 : 0,
              }}
            >
              Institute
            </motion.h2>

            {/* Subtitle */}
            <motion.div
              className="mb-8"
              animate={{
                opacity: hoveredSide === 'institute' ? 1 : 0.8,
              }}
            >
              <p className="text-xl text-teal-600 font-semibold mb-2">
                🎮 Learning Mode
              </p>
              <p className="text-lg text-gray-700">
                Level up your design skills
              </p>
            </motion.div>

            {/* Action hint */}
            <motion.div
              className="mt-8 text-teal-600 text-base font-medium"
              animate={{
                opacity: hoveredSide === 'institute' ? [0.6, 1, 0.6] : 0.5,
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Click to enter →
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Studio Panel - Right */}
        <motion.div
          className="relative flex-1 flex items-center justify-center cursor-pointer overflow-hidden bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50"
          onMouseEnter={() => !isTransitioning && setHoveredSide('studio')}
          onMouseLeave={() => !isTransitioning && setHoveredSide(null)}
          onClick={() => !isTransitioning && handleSelect('studio')}
          animate={{
            flex: isTransitioning 
              ? (selectedPath === 'studio' ? 2 : 0)
              : (hoveredSide === 'studio' ? 1.15 : hoveredSide === 'institute' ? 0.85 : 1),
            filter: isTransitioning && selectedPath === 'institute' ? 'blur(10px)' : 'blur(0px)',
          }}
          transition={{ 
            flex: { duration: isTransitioning ? 1.2 : 0.6, ease: "easeInOut" },
            filter: { duration: 0.8 }
          }}
        >
          <StudioBackground />

          {/* Glow effect on hover */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at center, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
            }}
            animate={{
              opacity: hoveredSide === 'studio' ? 1 : 0,
              scale: hoveredSide === 'studio' ? 1.2 : 1,
            }}
            transition={{ duration: 0.5 }}
          />

          {/* Studio Content */}
          <motion.div
            className="relative z-10 text-center px-8 md:px-16 max-w-xl"
            animate={{
              scale: hoveredSide === 'studio' ? 1.05 : 1,
              y: hoveredSide === 'studio' ? -20 : 0,
            }}
            transition={{ duration: 0.5 }}
          >
            {/* Icon badge */}
            <motion.div
              className="mb-8 flex justify-center"
              animate={{
                scale: hoveredSide === 'studio' ? [1, 1.1, 1] : 1,
                rotate: hoveredSide === 'studio' ? [0, 5, -5, 0] : 0,
              }}
              transition={{ duration: 0.6, repeat: hoveredSide === 'studio' ? Infinity : 0 }}
            >
              <div className="relative">
                {/* Outer glow ring */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full blur-2xl"
                  animate={{
                    scale: hoveredSide === 'studio' ? [1, 1.5, 1] : 1,
                    opacity: hoveredSide === 'studio' ? [0.2, 0.4, 0.2] : 0.15,
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                {/* Icon container */}
                <div className="relative bg-gradient-to-br from-amber-600 via-yellow-600 to-yellow-700 p-8 rounded-3xl shadow-2xl border-4 border-amber-400/50">
                  <Sparkles className="h-20 w-20 text-white" strokeWidth={1.5} />
                </div>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h2
              className="text-6xl md:text-7xl font-bold mb-6 text-gray-900"
              style={{ 
                fontFamily: 'Playfair Display, serif', 
                fontWeight: 700,
                letterSpacing: '0.02em',
                textShadow: hoveredSide === 'studio' ? '0 0 30px rgba(212, 175, 55, 0.3)' : 'none',
              }}
              animate={{
                y: hoveredSide === 'studio' ? -5 : 0,
              }}
            >
              Studio
            </motion.h2>

            {/* Subtitle */}
            <motion.div
              className="mb-8"
              animate={{
                opacity: hoveredSide === 'studio' ? 1 : 0.8,
              }}
            >
              <p className="text-xl text-amber-600 font-semibold mb-2">
                ✨ Professional Mode
              </p>
              <p className="text-lg text-gray-700" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Where creativity meets excellence
              </p>
            </motion.div>

            {/* Action hint */}
            <motion.div
              className="mt-8 text-amber-600 text-base font-medium"
              animate={{
                opacity: hoveredSide === 'studio' ? [0.6, 1, 0.6] : 0.5,
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Click to explore →
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Center Divider */}
      <motion.div
        className="absolute left-1/2 top-0 bottom-0 w-1 -ml-0.5 z-20 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(100, 100, 100, 0.2), transparent)',
        }}
        animate={{
          opacity: isTransitioning ? 0 : (hoveredSide ? 0.3 : 1),
          scaleY: isTransitioning ? 0 : 1,
        }}
        transition={{ duration: 0.5 }}
      />

      {/* Top Branding */}
      <motion.div
        className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
        initial={{ opacity: 0, y: -20 }}
        animate={{ 
          opacity: isTransitioning ? 0 : 1, 
          y: isTransitioning ? -50 : 0,
        }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center">
          <span className="bg-gradient-to-r from-[#14B8A6] to-[#FF7A59] bg-clip-text text-transparent">
            Ziyon
          </span>
          {' '}
          <span className="text-gray-900">
            Studio
          </span>
        </h1>
        <p className="text-center text-sm md:text-base font-medium mt-2 tracking-wide text-gray-600">
          Choose Your Role
        </p>
      </motion.div>

      {/* Bottom Tagline */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: isTransitioning ? 0 : 1,
          y: isTransitioning ? 50 : 0,
        }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <motion.p
          className="text-xs md:text-sm font-medium tracking-widest text-gray-500"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          CRAFTING EXPERIENCES · CREATING CREATORS
        </motion.p>
      </motion.div>

      {/* Transition Overlay */}
      <TransitionOverlay />
    </div>
  );
}