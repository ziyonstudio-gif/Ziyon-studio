import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { 
  Calculator, 
  Sparkles, 
  Zap, 
  Star, 
  Crown, 
  Rocket, 
  Wand2,
  ArrowRight,
  Heart,
  Diamond,
  Gem,
  Target,
  Lightbulb,
  Gift,
  Volume2,
  Activity,
  Cpu,
  Atom,
  Layers,
  Palette,
  MousePointer2,
  Waves,
  TrendingUp
} from 'lucide-react';

interface UltimateQuoteButtonProps {
  onQuoteClick: () => void;
  className?: string;
}

export function UltimateQuoteButton({ onQuoteClick, className = '' }: UltimateQuoteButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [energyLevel, setEnergyLevel] = useState(0);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [neuralNetwork, setNeuralNetwork] = useState<Array<{ id: number; x: number; y: number; active: boolean }>>([]);
  const [quantumParticles, setQuantumParticles] = useState<Array<{ 
    id: number; 
    x: number; 
    y: number; 
    vx: number; 
    vy: number; 
    energy: number;
    quantum: boolean;
  }>>([]);

  const buttonRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [10, -10]);
  const rotateY = useTransform(mouseX, [-300, 300], [-10, 10]);

  // Phase configurations
  const phases = [
    { 
      name: 'Initialization',
      colors: ['from-blue-500', 'via-cyan-500', 'to-teal-500'],
      icon: Cpu,
      energy: 25
    },
    { 
      name: 'Neural Activation',
      colors: ['from-purple-500', 'via-indigo-500', 'to-blue-500'],
      icon: Activity,
      energy: 50
    },
    { 
      name: 'Quantum Processing',
      colors: ['from-pink-500', 'via-violet-500', 'to-purple-500'],
      icon: Atom,
      energy: 75
    },
    { 
      name: 'Reality Synthesis',
      colors: ['from-yellow-400', 'via-orange-500', 'to-red-500'],
      icon: Wand2,
      energy: 100
    },
    { 
      name: 'Dimensional Transcendence',
      colors: ['from-emerald-400', 'via-teal-500', 'to-cyan-600'],
      icon: Layers,
      energy: 125
    }
  ];

  const currentPhaseData = phases[currentPhase];

  // Advanced mouse tracking with momentum
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    
    mouseX.set(deltaX);
    mouseY.set(deltaY);
    
    // Update energy based on mouse movement
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    setEnergyLevel(prev => Math.min(150, prev + distance * 0.01));
  }, [mouseX, mouseY]);

  // Neural network simulation
  const initializeNeuralNetwork = useCallback(() => {
    const nodes = Array.from({ length: 16 }, (_, i) => ({
      id: i,
      x: (i % 4) * 25 + 10,
      y: Math.floor(i / 4) * 25 + 10,
      active: false
    }));
    setNeuralNetwork(nodes);
  }, []);

  const activateNeuralNodes = useCallback(() => {
    if (!isHovered) return;
    
    setNeuralNetwork(prev => prev.map(node => ({
      ...node,
      active: Math.random() > 0.7
    })));
  }, [isHovered]);

  // Quantum particle system
  const updateQuantumParticles = useCallback(() => {
    if (!isHovered) return;
    
    setQuantumParticles(prev => {
      // Add new quantum particles
      const newParticles = Array.from({ length: 2 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 400,
        y: Math.random() * 200,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        energy: Math.random() * 100 + 50,
        quantum: Math.random() > 0.5
      }));
      
      // Update existing particles with quantum behavior
      const updatedParticles = prev
        .map(particle => {
          const newX = particle.x + particle.vx;
          const newY = particle.y + particle.vy;
          
          // Quantum tunneling effect
          let tunnelX = newX;
          let tunnelY = newY;
          
          if (particle.quantum && Math.random() > 0.98) {
            tunnelX = Math.random() * 400;
            tunnelY = Math.random() * 200;
          }
          
          return {
            ...particle,
            x: tunnelX,
            y: tunnelY,
            vx: particle.vx * 0.98 + (Math.random() - 0.5) * 0.2,
            vy: particle.vy * 0.98 + (Math.random() - 0.5) * 0.2,
            energy: particle.energy - 1
          };
        })
        .filter(particle => 
          particle.energy > 0 && 
          particle.x > -50 && particle.x < 450 && 
          particle.y > -50 && particle.y < 250
        );
      
      return [...updatedParticles, ...newParticles].slice(0, 30);
    });
  }, [isHovered]);

  // Phase progression
  useEffect(() => {
    if (!isHovered) return;
    
    const interval = setInterval(() => {
      setCurrentPhase(prev => (prev + 1) % phases.length);
      setEnergyLevel(prev => Math.min(150, prev + 10));
    }, 3000);
    
    return () => clearInterval(interval);
  }, [isHovered]);

  // Neural network updates
  useEffect(() => {
    if (!isHovered) return;
    
    const interval = setInterval(activateNeuralNodes, 200);
    return () => clearInterval(interval);
  }, [isHovered, activateNeuralNodes]);

  // Quantum particle updates
  useEffect(() => {
    if (!isHovered) return;
    
    const interval = setInterval(updateQuantumParticles, 100);
    return () => clearInterval(interval);
  }, [isHovered, updateQuantumParticles]);

  // Initialize neural network
  useEffect(() => {
    initializeNeuralNetwork();
  }, [initializeNeuralNetwork]);

  // Energy decay
  useEffect(() => {
    const interval = setInterval(() => {
      setEnergyLevel(prev => Math.max(0, prev - 1));
    }, 100);
    
    return () => clearInterval(interval);
  }, []);

  // Ultimate click handler
  const handleClick = async () => {
    setIsPressed(true);
    setIsLoading(true);
    setEnergyLevel(200);
    
    // Dramatic loading sequence
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    setIsLoading(false);
    setIsPressed(false);
    onQuoteClick();
  };

  const PhaseIcon = currentPhaseData.icon;

  return (
    <div className="relative inline-block perspective-1000">
      {/* Quantum particle field */}
      <div className="absolute inset-0 w-[400px] h-[200px] -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 pointer-events-none overflow-hidden">
        <AnimatePresence>
          {quantumParticles.map(particle => (
            <motion.div
              key={particle.id}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: particle.quantum 
                  ? `radial-gradient(circle, rgba(255, 0, 255, ${particle.energy / 100}) 0%, transparent 70%)`
                  : `radial-gradient(circle, rgba(0, 255, 255, ${particle.energy / 100}) 0%, transparent 70%)`,
                boxShadow: particle.quantum 
                  ? `0 0 8px rgba(255, 0, 255, ${particle.energy / 200})`
                  : `0 0 8px rgba(0, 255, 255, ${particle.energy / 200})`
              }}
              initial={{ x: particle.x, y: particle.y, opacity: 0, scale: 0 }}
              animate={{ 
                x: particle.x, 
                y: particle.y, 
                opacity: particle.energy / 100,
                scale: particle.quantum ? [1, 1.5, 1] : [1, 1.2, 1]
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: particle.quantum ? 0.5 : 1 }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Neural network visualization */}
      {isHovered && (
        <div className="absolute inset-0 w-[120px] h-[120px] -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 pointer-events-none">
          <svg width="120" height="120" className="absolute inset-0">
            {/* Neural connections */}
            {neuralNetwork.map((node, i) => 
              neuralNetwork.slice(i + 1).map((otherNode, j) => {
                const distance = Math.sqrt(
                  Math.pow(node.x - otherNode.x, 2) + Math.pow(node.y - otherNode.y, 2)
                );
                if (distance < 40 && (node.active || otherNode.active)) {
                  return (
                    <motion.line
                      key={`${i}-${j}`}
                      x1={node.x}
                      y1={node.y}
                      x2={otherNode.x}
                      y2={otherNode.y}
                      stroke="rgba(138, 43, 226, 0.6)"
                      strokeWidth="1"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.6 }}
                      transition={{ duration: 0.3 }}
                    />
                  );
                }
                return null;
              })
            )}
            
            {/* Neural nodes */}
            {neuralNetwork.map(node => (
              <motion.circle
                key={node.id}
                cx={node.x}
                cy={node.y}
                r="3"
                fill={node.active ? "#8b5cf6" : "#6b7280"}
                animate={{
                  r: node.active ? [3, 5, 3] : 3,
                  fill: node.active ? ["#8b5cf6", "#a855f7", "#8b5cf6"] : "#6b7280"
                }}
                transition={{ duration: 0.5, repeat: node.active ? Infinity : 0 }}
              />
            ))}
          </svg>
        </div>
      )}

      {/* Main button container */}
      <motion.div
        ref={buttonRef}
        className="relative cursor-pointer"
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => {
          setIsHovered(true);
          setEnergyLevel(50);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          setQuantumParticles([]);
          setEnergyLevel(0);
          mouseX.set(0);
          mouseY.set(0);
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Energy field rings */}
        <AnimatePresence>
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0 border-2 border-purple-500/20 rounded-full"
              style={{
                width: `${120 + i * 20}%`,
                height: `${120 + i * 20}%`,
                left: `${-10 - i * 10}%`,
                top: `${-10 - i * 10}%`
              }}
              initial={{ scale: 1, opacity: 0 }}
              animate={isHovered ? {
                scale: [1, 1.2, 1],
                opacity: [0, 0.3, 0]
              } : { opacity: 0 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3
              }}
            />
          ))}
        </AnimatePresence>

        {/* Main button */}
        <motion.button
          className={`
            group relative overflow-hidden rounded-3xl
            px-16 py-8 min-h-[100px]
            font-bold text-2xl text-white
            bg-gradient-to-r ${currentPhaseData.colors[0]} ${currentPhaseData.colors[1]} ${currentPhaseData.colors[2]}
            border-4 border-white/20
            shadow-2xl backdrop-blur-sm
            transition-all duration-700 ease-out
            focus:outline-none focus:ring-4 focus:ring-purple-500/50
            transform-gpu
            ${className}
          `}
          onClick={handleClick}
          disabled={isLoading}
          style={{
            boxShadow: `0 25px 50px -12px rgba(138, 43, 226, ${energyLevel / 200}), 
                       0 0 ${energyLevel}px rgba(138, 43, 226, 0.5)`,
          }}
        >
          {/* Energy core */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/30 to-white/10 rounded-3xl"
            animate={{
              scale: isHovered ? [1, 1.05, 1] : 1,
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Quantum interference patterns */}
          <div className="absolute inset-0 opacity-20">
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-white to-transparent"
                style={{ top: `${15 + i * 15}%` }}
                animate={isHovered ? {
                  x: ['-100%', '100%'],
                  opacity: [0, 1, 0]
                } : {}}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />
            ))}
          </div>

          {/* Content container */}
          <div className="relative z-10 flex items-center justify-center gap-6">
            {/* Dynamic icon with energy field */}
            <motion.div
              className="relative"
              animate={isLoading ? {
                rotate: 360,
                scale: [1, 1.3, 1]
              } : isHovered ? {
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              } : {}}
              transition={{ 
                duration: isLoading ? 1 : 4, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <PhaseIcon className="h-12 w-12" />
              
              {/* Icon energy aura */}
              <motion.div
                className="absolute inset-0 bg-white/20 rounded-full blur-xl"
                animate={isHovered ? {
                  scale: [1, 2, 1],
                  opacity: [0.2, 0.8, 0.2]
                } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>

            {/* Multi-line text content */}
            <motion.div className="flex flex-col items-start">
              <motion.span
                className="text-2xl font-bold"
                animate={isHovered ? { 
                  scale: [1, 1.05, 1],
                  textShadow: ["0 0 10px rgba(255,255,255,0.5)", "0 0 20px rgba(255,255,255,0.8)", "0 0 10px rgba(255,255,255,0.5)"]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {isLoading ? 'TRANSCENDING...' : 'ULTIMATE QUOTE'}
              </motion.span>
              
              <motion.span
                className="text-sm opacity-80 font-medium"
                initial={{ width: 0, opacity: 0 }}
                animate={isHovered ? { width: 'auto', opacity: 0.8 } : { width: 0, opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {currentPhaseData.name} • Energy: {Math.round(energyLevel)}%
              </motion.span>
            </motion.div>

            {/* Dimensional portal arrow */}
            <motion.div
              className="relative"
              animate={isLoading ? {
                x: [0, 20, 0],
                opacity: [1, 0.3, 1]
              } : isHovered ? {
                x: [0, 15, 0],
                rotateY: [0, 180, 360]
              } : {}}
              transition={{ 
                duration: isLoading ? 1 : 3, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <ArrowRight className="h-8 w-8" />
              
              {/* Portal rings around arrow */}
              {isHovered && Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 border border-white/30 rounded-full"
                  style={{
                    width: `${150 + i * 30}%`,
                    height: `${150 + i * 30}%`,
                    left: `${-25 - i * 15}%`,
                    top: `${-25 - i * 15}%`
                  }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.1, 0.3],
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.5
                  }}
                />
              ))}
            </motion.div>
          </div>

          {/* Energy progress bar */}
          {isLoading && (
            <motion.div
              className="absolute bottom-0 left-0 h-2 bg-gradient-to-r from-white/60 via-yellow-400 to-white/60 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          )}

          {/* Corner quantum signatures */}
          {Array.from({ length: 4 }).map((_, i) => {
            const positions = [
              'top-4 left-4',
              'top-4 right-4', 
              'bottom-4 left-4',
              'bottom-4 right-4'
            ];
            const icons = [Sparkles, Star, Diamond, Gem];
            const Icon = icons[i];
            
            return (
              <motion.div
                key={i}
                className={`absolute ${positions[i]}`}
                animate={isHovered ? {
                  rotate: [0, 360],
                  scale: [0, 1.5, 0],
                  opacity: [0, 1, 0]
                } : {}}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  delay: i * 0.5
                }}
              >
                <Icon className="h-5 w-5 text-white/80" />
              </motion.div>
            );
          })}

          {/* Holographic overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-45 from-transparent via-white/10 to-transparent rounded-3xl"
            animate={isHovered ? {
              background: [
                'linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent)',
                'linear-gradient(135deg, transparent, rgba(255,255,255,0.1), transparent)',
                'linear-gradient(225deg, transparent, rgba(255,255,255,0.1), transparent)',
                'linear-gradient(315deg, transparent, rgba(255,255,255,0.1), transparent)'
              ]
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.button>

        {/* Floating status display */}
        <AnimatePresence>
          {isHovered && !isLoading && (
            <motion.div
              className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-black/90 text-white px-6 py-3 rounded-2xl text-sm backdrop-blur-md border border-purple-500/30"
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-3">
                <Volume2 className="h-4 w-4 text-purple-400" />
                <span className="holographic-text">Reality Interface Active</span>
                <Waves className="h-4 w-4 text-cyan-400" />
              </div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dimensional rift effect */}
        <AnimatePresence>
          {isPressed && !isLoading && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-cyan-500/30 rounded-3xl border-4 border-white/50"
              initial={{ scale: 1, opacity: 0 }}
              animate={{ scale: 1.1, opacity: 1 }}
              exit={{ scale: 1, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}