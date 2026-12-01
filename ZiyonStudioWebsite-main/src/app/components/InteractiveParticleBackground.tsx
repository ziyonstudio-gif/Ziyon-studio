import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGame } from './GameSystem';
import { Sparkles, Star, Gem, Zap } from 'lucide-react';

interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  type: 'normal' | 'collectible' | 'special' | 'rare';
  life: number;
  maxLife: number;
  collected: boolean;
  value: number;
}

interface CollectEffect {
  id: string;
  x: number;
  y: number;
  value: number;
  type: string;
}

export function InteractiveParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [collectEffects, setCollectEffects] = useState<CollectEffect[]>([]);
  const { collectParticle, addXP } = useGame();

  const createParticle = useCallback((x?: number, y?: number): Particle => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return {
        id: Math.random().toString(36).substr(2, 9),
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 2,
        color: '#FFD700',
        type: 'normal',
        life: 1000,
        maxLife: 1000,
        collected: false,
        value: 1
      };
    }

    const type = Math.random() < 0.1 ? 'collectible' : Math.random() < 0.05 ? 'special' : Math.random() < 0.02 ? 'rare' : 'normal';
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      x: x ?? Math.random() * canvas.width,
      y: y ?? Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * (type === 'collectible' ? 0.3 : 0.8),
      vy: (Math.random() - 0.5) * (type === 'collectible' ? 0.3 : 0.8),
      size: type === 'rare' ? 6 : type === 'special' ? 4 : type === 'collectible' ? 3 : Math.random() * 2 + 1,
      color: type === 'rare' ? '#9333EA' : type === 'special' ? '#F59E0B' : type === 'collectible' ? '#10B981' : Math.random() > 0.5 ? '#FFD700' : '#FF0000',
      type,
      life: type === 'collectible' || type === 'special' || type === 'rare' ? 5000 : 2000,
      maxLife: type === 'collectible' || type === 'special' || type === 'rare' ? 5000 : 2000,
      collected: false,
      value: type === 'rare' ? 50 : type === 'special' ? 25 : type === 'collectible' ? 10 : 1
    };
  }, []);

  const handleCanvasClick = useCallback((event: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    // Check for particle collection
    particlesRef.current.forEach(particle => {
      if (particle.collected) return;
      
      const distance = Math.sqrt(
        Math.pow(clickX - particle.x, 2) + Math.pow(clickY - particle.y, 2)
      );

      if (distance < particle.size + 10) {
        particle.collected = true;
        collectParticle();
        
        if (particle.type !== 'normal') {
          addXP(particle.value, `${particle.type} particle`);
        }

        // Create collect effect
        const effectId = Math.random().toString(36).substr(2, 9);
        setCollectEffects(prev => [...prev, {
          id: effectId,
          x: clickX,
          y: clickY,
          value: particle.value,
          type: particle.type
        }]);

        // Remove effect after animation
        setTimeout(() => {
          setCollectEffects(prev => prev.filter(effect => effect.id !== effectId));
        }, 1000);

        // Create burst effect
        for (let i = 0; i < 5; i++) {
          particlesRef.current.push(createParticle(clickX, clickY));
        }
      }
    });

    // Create new particles at click location
    for (let i = 0; i < 3; i++) {
      particlesRef.current.push(createParticle(
        clickX + (Math.random() - 0.5) * 50,
        clickY + (Math.random() - 0.5) * 50
      ));
    }
  }, [createParticle, collectParticle, addXP]);

  const handleMouseMove = useCallback((event: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('click', handleCanvasClick);
    canvas.addEventListener('mousemove', handleMouseMove);

    // Initialize particles
    for (let i = 0; i < 60; i++) {
      particlesRef.current.push(createParticle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter(particle => {
        if (particle.collected) {
          return false;
        }

        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Update life
        particle.life -= 16; // Assuming 60fps
        if (particle.life <= 0) return false;

        // Mouse attraction for collectible particles
        if (particle.type !== 'normal') {
          const dx = mouseRef.current.x - particle.x;
          const dy = mouseRef.current.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            const force = (100 - distance) / 1000;
            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
          }
        }

        // Draw particle
        const opacity = particle.life / particle.maxLife;
        const pulseScale = particle.type !== 'normal' ? 1 + Math.sin(Date.now() * 0.01 + particle.x) * 0.3 : 1;
        
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * pulseScale, 0, Math.PI * 2);
        
        if (particle.type === 'rare') {
          // Rare particles have a special glow
          const gradient = ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, particle.size * 3
          );
          gradient.addColorStop(0, `${particle.color}${Math.floor(opacity * 255).toString(16).padStart(2, '0')}`);
          gradient.addColorStop(1, 'transparent');
          ctx.fillStyle = gradient;
          ctx.fill();
        } else if (particle.type === 'special') {
          // Special particles sparkle
          ctx.fillStyle = `${particle.color}${Math.floor(opacity * 255).toString(16).padStart(2, '0')}`;
          ctx.fill();
          
          // Add sparkle effect
          ctx.strokeStyle = '#FFFFFF80';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particle.x - particle.size * 2, particle.y);
          ctx.lineTo(particle.x + particle.size * 2, particle.y);
          ctx.moveTo(particle.x, particle.y - particle.size * 2);
          ctx.lineTo(particle.x, particle.y + particle.size * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = `${particle.color}${Math.floor(opacity * 255).toString(16).padStart(2, '0')}`;
          ctx.fill();
        }

        // Draw connections for nearby particles
        if (particle.type === 'normal') {
          particlesRef.current.forEach(otherParticle => {
            if (otherParticle.id !== particle.id && otherParticle.type === 'normal') {
              const dx = particle.x - otherParticle.x;
              const dy = particle.y - otherParticle.y;
              const distance = Math.sqrt(dx * dx + dy * dy);

              if (distance < 80) {
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(otherParticle.x, otherParticle.y);
                ctx.strokeStyle = `rgba(255, 215, 0, ${0.1 * (1 - distance / 80) * opacity})`;
                ctx.stroke();
              }
            }
          });
        }

        return true;
      });

      // Add new particles occasionally
      if (Math.random() < 0.02 && particlesRef.current.length < 80) {
        particlesRef.current.push(createParticle());
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('click', handleCanvasClick);
      canvas.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [createParticle, handleCanvasClick, handleMouseMove]);

  const getEffectIcon = (type: string) => {
    switch (type) {
      case 'rare': return <Gem className="h-6 w-6" />;
      case 'special': return <Star className="h-5 w-5" />;
      case 'collectible': return <Sparkles className="h-4 w-4" />;
      default: return <Zap className="h-3 w-3" />;
    }
  };

  const getEffectColor = (type: string) => {
    switch (type) {
      case 'rare': return 'from-purple-500 to-pink-500';
      case 'special': return 'from-yellow-500 to-orange-500';
      case 'collectible': return 'from-green-500 to-blue-500';
      default: return 'from-yellow-500 to-red-500';
    }
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-auto z-0 cursor-crosshair"
        style={{ opacity: 0.4 }}
      />
      
      {/* Collection Effects */}
      <AnimatePresence>
        {collectEffects.map(effect => (
          <motion.div
            key={effect.id}
            initial={{ opacity: 1, scale: 0.5, y: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: -50 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="fixed pointer-events-none z-30"
            style={{ left: effect.x - 20, top: effect.y - 20 }}
          >
            <div className={`bg-gradient-to-r ${getEffectColor(effect.type)} rounded-full p-2 flex items-center justify-center shadow-lg`}>
              <div className="text-white">
                {getEffectIcon(effect.type)}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center mt-1"
            >
              <span className="text-white text-sm font-bold bg-black/50 px-2 py-1 rounded">
                +{effect.value}
              </span>
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
}