import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGame } from './GameSystem';
import { MessageCircle, X, Lightbulb, Star, Zap, Heart, Crown } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

interface MascotMessage {
  id: string;
  text: string;
  type: 'welcome' | 'achievement' | 'tip' | 'challenge' | 'celebration';
  duration?: number;
  actions?: Array<{
    label: string;
    action: () => void;
    variant?: 'primary' | 'secondary';
  }>;
}

export function GameMascot() {
  const { gameState } = useGame();
  const [currentMessage, setCurrentMessage] = useState<MascotMessage | null>(null);
  const [mascotMood, setMascotMood] = useState<'idle' | 'happy' | 'excited' | 'thinking'>('idle');
  const [showMascot, setShowMascot] = useState(true);
  const [hasShownWelcome, setHasShownWelcome] = useState(false);

  // Mascot messages based on game state
  const messages: MascotMessage[] = [
    {
      id: 'welcome',
      text: "Hey there, creative explorer! I'm Zara, your design companion. Welcome to ZION Studio! Click on the glowing particles around the screen to collect XP and unlock achievements. Let's create something amazing together!",
      type: 'welcome',
      duration: 8000,
      actions: [
        {
          label: "Let's Go!",
          action: () => setCurrentMessage(null),
          variant: 'primary'
        },
        {
          label: "Tell me more",
          action: () => showTipMessage(),
          variant: 'secondary'
        }
      ]
    },
    {
      id: 'first_particles',
      text: "Great job collecting particles! Keep clicking the colorful ones - green particles give 10 XP, gold ones give 25 XP, and rare purple particles give 50 XP!",
      type: 'tip',
      duration: 5000
    },
    {
      id: 'level_up',
      text: "Congratulations on leveling up! You're becoming a true design explorer. Each level unlocks new possibilities!",
      type: 'celebration',
      duration: 4000
    },
    {
      id: 'achievement_unlock',
      text: "Achievement unlocked! You're making great progress. Keep exploring to discover more hidden achievements!",
      type: 'achievement',
      duration: 4000
    },
    {
      id: 'page_exploration',
      text: "I see you're exploring different pages - excellent! Each page you visit brings you closer to understanding what ZION Studio is all about.",
      type: 'tip',
      duration: 5000
    },
    {
      id: 'portfolio_tip',
      text: "Pro tip: Check out our Portfolio page to see some amazing projects. You might find some hidden interactive elements there!",
      type: 'tip',
      duration: 6000,
      actions: [
        {
          label: "Show me!",
          action: () => {
            // This would trigger navigation to portfolio
            setCurrentMessage(null);
          },
          variant: 'primary'
        }
      ]
    }
  ];

  const showMessage = (messageId: string) => {
    const message = messages.find(m => m.id === messageId);
    if (message) {
      setCurrentMessage(message);
      setMascotMood('excited');
      
      if (message.duration) {
        setTimeout(() => {
          setCurrentMessage(null);
          setMascotMood('idle');
        }, message.duration);
      }
    }
  };

  const showTipMessage = () => {
    const tips = [
      "Did you know? You can interact with almost everything on this website! Hover over buttons, click on elements, and explore every corner.",
      "Secret tip: Some achievements are hidden and only unlock when you perform specific actions. Keep exploring!",
      "The particle system responds to your mouse movements. Try moving your cursor around collectible particles!",
      "Each page has its own unique interactive elements. Make sure to visit all sections of ZION Studio!"
    ];
    
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setCurrentMessage({
      id: 'random_tip',
      text: randomTip,
      type: 'tip',
      duration: 6000
    });
  };

  // Show welcome message on first visit
  useEffect(() => {
    if (!hasShownWelcome && gameState.totalInteractions === 0) {
      setTimeout(() => {
        showMessage('welcome');
        setHasShownWelcome(true);
      }, 2000);
    }
  }, [gameState.totalInteractions, hasShownWelcome]);

  // React to game state changes
  useEffect(() => {
    if (gameState.collectedParticles === 1 && !currentMessage) {
      showMessage('first_particles');
    }
  }, [gameState.collectedParticles, currentMessage]);

  useEffect(() => {
    if (gameState.visitedPages.length === 3 && !currentMessage) {
      showMessage('page_exploration');
    }
  }, [gameState.visitedPages.length, currentMessage]);

  // Show random tips occasionally
  useEffect(() => {
    const interval = setInterval(() => {
      if (!currentMessage && Math.random() < 0.3 && gameState.totalInteractions > 10) {
        showTipMessage();
      }
    }, 30000); // Every 30 seconds

    return () => clearInterval(interval);
  }, [currentMessage, gameState.totalInteractions]);

  const getMascotExpression = () => {
    switch (mascotMood) {
      case 'happy':
        return '😊';
      case 'excited':
        return '🤩';
      case 'thinking':
        return '🤔';
      default:
        return '😄';
    }
  };

  const getMascotColor = () => {
    if (gameState.level >= 10) return 'from-purple-500 to-pink-500';
    if (gameState.level >= 5) return 'from-yellow-500 to-orange-500';
    return 'from-yellow-500 to-red-500';
  };

  if (!showMascot) return null;

  return (
    <div className="fixed bottom-4 left-4 z-40">
      {/* Mascot Character */}
      <motion.div
        className="relative"
        animate={{
          y: [0, -10, 0],
          rotate: [-2, 2, -2]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Mascot Body */}
        <motion.div
          className={`w-16 h-16 bg-gradient-to-br ${getMascotColor()} rounded-full flex items-center justify-center shadow-lg border-2 border-white/20 cursor-pointer`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => currentMessage ? setCurrentMessage(null) : showTipMessage()}
        >
          <motion.div
            className="text-2xl"
            animate={{
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {getMascotExpression()}
          </motion.div>
        </motion.div>

        {/* Level indicator */}
        <motion.div
          className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-500 to-red-500 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold text-black"
          animate={{
            rotate: [0, 360]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {gameState.level}
        </motion.div>

        {/* Notification dot */}
        {currentMessage && (
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [1, 0.5, 1]
            }}
            transition={{
              duration: 1,
              repeat: Infinity
            }}
          />
        )}

        {/* Sparkle effects */}
        <motion.div
          className="absolute -inset-4 pointer-events-none"
          animate={{
            rotate: [0, 360]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-yellow-400 rounded-full"
              style={{
                left: `${50 + 30 * Math.cos((i * 60) * Math.PI / 180)}%`,
                top: `${50 + 30 * Math.sin((i * 60) * Math.PI / 180)}%`
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Message Bubble */}
      <AnimatePresence>
        {currentMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 left-0 max-w-sm"
          >
            <Card className="bg-gradient-to-br from-gray-900 to-black border border-yellow-500/30 shadow-2xl shadow-yellow-500/10">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="text-yellow-500">
                      {currentMessage.type === 'achievement' && <Star className="h-4 w-4" />}
                      {currentMessage.type === 'tip' && <Lightbulb className="h-4 w-4" />}
                      {currentMessage.type === 'celebration' && <Crown className="h-4 w-4" />}
                      {currentMessage.type === 'challenge' && <Zap className="h-4 w-4" />}
                      {currentMessage.type === 'welcome' && <Heart className="h-4 w-4" />}
                    </div>
                    <span className="text-yellow-500 font-bold text-sm">Zara</span>
                  </div>
                  <Button
                    onClick={() => setCurrentMessage(null)}
                    className="p-1 h-6 w-6 bg-transparent hover:bg-red-500/20 text-gray-400 hover:text-red-500"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
                
                <p className="text-white text-sm leading-relaxed mb-3">
                  {currentMessage.text}
                </p>

                {currentMessage.actions && (
                  <div className="flex gap-2">
                    {currentMessage.actions.map((action, index) => (
                      <Button
                        key={index}
                        onClick={action.action}
                        className={`px-3 py-1 text-xs ${
                          action.variant === 'primary'
                            ? 'bg-yellow-500 hover:bg-yellow-600 text-black'
                            : 'bg-gray-700 hover:bg-gray-600 text-white'
                        }`}
                      >
                        {action.label}
                      </Button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Speech bubble tail */}
            <div className="absolute bottom-0 left-8 transform translate-y-full">
              <div className="border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-gray-900"></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mascot toggle button */}
      <motion.button
        onClick={() => setShowMascot(!showMascot)}
        className="absolute -top-2 -right-8 w-6 h-6 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center text-xs text-white"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageCircle className="h-3 w-3" />
      </motion.button>
    </div>
  );
}