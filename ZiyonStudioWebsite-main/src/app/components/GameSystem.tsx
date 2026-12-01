import { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Star, Zap, Target, Award, Gift, Sparkles, Crown, Gem, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface GameState {
  xp: number;
  level: number;
  achievements: Achievement[];
  collectedParticles: number;
  visitedPages: string[];
  completedChallenges: string[];
  streak: number;
  totalInteractions: number;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: JSX.Element;
  xpReward: number;
  unlocked: boolean;
  unlockedAt?: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface GameContextType {
  gameState: GameState;
  addXP: (amount: number, source?: string) => void;
  unlockAchievement: (achievementId: string) => void;
  visitPage: (page: string) => void;
  collectParticle: () => void;
  completeChallenge: (challengeId: string) => void;
  incrementInteraction: () => void;
}

const GameContext = createContext<GameContextType | null>(null);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};

const initialAchievements: Achievement[] = [
  {
    id: 'first_visit',
    title: 'Welcome Explorer!',
    description: 'Welcome to ZION Studio',
    icon: <Star className="h-5 w-5" />,
    xpReward: 50,
    unlocked: false,
    rarity: 'common'
  },
  {
    id: 'page_explorer',
    title: 'Page Explorer',
    description: 'Visit 3 different pages',
    icon: <Target className="h-5 w-5" />,
    xpReward: 100,
    unlocked: false,
    rarity: 'common'
  },
  {
    id: 'particle_collector',
    title: 'Particle Hunter',
    description: 'Collect 10 particles',
    icon: <Sparkles className="h-5 w-5" />,
    xpReward: 150,
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 'interaction_master',
    title: 'Interaction Master',
    description: 'Perform 25 interactions',
    icon: <Zap className="h-5 w-5" />,
    xpReward: 200,
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 'design_enthusiast',
    title: 'Design Enthusiast',
    description: 'Spend 5 minutes exploring',
    icon: <Heart className="h-5 w-5" />,
    xpReward: 300,
    unlocked: false,
    rarity: 'epic'
  },
  {
    id: 'portfolio_master',
    title: 'Portfolio Master',
    description: 'View all portfolio items',
    icon: <Trophy className="h-5 w-5" />,
    xpReward: 500,
    unlocked: false,
    rarity: 'epic'
  },
  {
    id: 'ultimate_explorer',
    title: 'Ultimate Explorer',
    description: 'Unlock all achievements',
    icon: <Crown className="h-5 w-5" />,
    xpReward: 1000,
    unlocked: false,
    rarity: 'legendary'
  }
];

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('zion-game-state');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return {
            ...parsed,
            achievements: parsed.achievements.map((achievement: any) => ({
              ...achievement,
              icon: getAchievementIcon(achievement.id),
              unlockedAt: achievement.unlockedAt ? new Date(achievement.unlockedAt) : undefined
            }))
          };
        } catch {
          // Fall back to initial state if parsing fails
        }
      }
    }
    
    return {
      xp: 0,
      level: 1,
      achievements: initialAchievements,
      collectedParticles: 0,
      visitedPages: [],
      completedChallenges: [],
      streak: 0,
      totalInteractions: 0
    };
  });

  const [showNotification, setShowNotification] = useState<{
    type: 'xp' | 'achievement' | 'level';
    message: string;
    icon?: JSX.Element;
    color?: string;
  } | null>(null);

  // Helper function to get achievement icons
  function getAchievementIcon(achievementId: string): JSX.Element {
    switch (achievementId) {
      case 'first_visit':
        return <Star className="h-5 w-5" />;
      case 'page_explorer':
        return <Target className="h-5 w-5" />;
      case 'particle_collector':
        return <Sparkles className="h-5 w-5" />;
      case 'interaction_master':
        return <Zap className="h-5 w-5" />;
      case 'design_enthusiast':
        return <Heart className="h-5 w-5" />;
      case 'portfolio_master':
        return <Trophy className="h-5 w-5" />;
      case 'ultimate_explorer':
        return <Crown className="h-5 w-5" />;
      default:
        return <Star className="h-5 w-5" />;
    }
  }

  // Save to localStorage whenever gameState changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('zion-game-state', JSON.stringify({
        ...gameState,
        achievements: gameState.achievements.map(a => ({
          ...a,
          icon: undefined // Don't save JSX elements
        }))
      }));
    }
  }, [gameState]);

  // Check for level up
  useEffect(() => {
    const newLevel = Math.floor(gameState.xp / 1000) + 1;
    if (newLevel > gameState.level) {
      setGameState(prev => ({ ...prev, level: newLevel }));
      showNotificationMessage({
        type: 'level',
        message: `Level Up! You're now Level ${newLevel}`,
        icon: <Crown className="h-5 w-5" />,
        color: 'from-yellow-500 to-orange-500'
      });
      
      // Award level up bonus
      setTimeout(() => {
        addXP(100, 'Level Up Bonus');
      }, 100);
    }
  }, [gameState.xp]);

  // Check for achievements
  useEffect(() => {
    const checkAchievements = () => {
      gameState.achievements.forEach(achievement => {
        if (!achievement.unlocked) {
          let shouldUnlock = false;
          
          switch (achievement.id) {
            case 'first_visit':
              shouldUnlock = gameState.totalInteractions > 0;
              break;
            case 'page_explorer':
              shouldUnlock = gameState.visitedPages.length >= 3;
              break;
            case 'particle_collector':
              shouldUnlock = gameState.collectedParticles >= 10;
              break;
            case 'interaction_master':
              shouldUnlock = gameState.totalInteractions >= 25;
              break;
            case 'design_enthusiast':
              shouldUnlock = gameState.xp >= 500;
              break;
            case 'portfolio_master':
              shouldUnlock = gameState.visitedPages.includes('portfolio') && gameState.totalInteractions >= 50;
              break;
            case 'ultimate_explorer':
              shouldUnlock = gameState.achievements.filter(a => a.unlocked && a.id !== 'ultimate_explorer').length >= 6;
              break;
          }
          
          if (shouldUnlock) {
            unlockAchievement(achievement.id);
          }
        }
      });
    };
    
    checkAchievements();
  }, [gameState.visitedPages, gameState.collectedParticles, gameState.totalInteractions, gameState.xp]);

  const showNotificationMessage = useCallback((notification: typeof showNotification) => {
    setShowNotification(notification);
    setTimeout(() => setShowNotification(null), 3000);
  }, []);

  const addXP = useCallback((amount: number, source?: string) => {
    setGameState(prev => ({ ...prev, xp: prev.xp + amount }));
    showNotificationMessage({
      type: 'xp',
      message: `+${amount} XP${source ? ` from ${source}` : ''}`,
      icon: <Zap className="h-4 w-4" />,
      color: 'from-blue-500 to-purple-500'
    });
  }, [showNotificationMessage]);

  const unlockAchievement = useCallback((achievementId: string) => {
    setGameState(prev => ({
      ...prev,
      achievements: prev.achievements.map(achievement =>
        achievement.id === achievementId
          ? { ...achievement, unlocked: true, unlockedAt: new Date() }
          : achievement
      )
    }));
    
    const achievement = gameState.achievements.find(a => a.id === achievementId);
    if (achievement) {
      setTimeout(() => {
        addXP(achievement.xpReward, `Achievement: ${achievement.title}`);
      }, 100);
      
      showNotificationMessage({
        type: 'achievement',
        message: `Achievement Unlocked: ${achievement.title}`,
        icon: achievement.icon,
        color: `from-${achievement.rarity === 'legendary' ? 'purple' : achievement.rarity === 'epic' ? 'orange' : achievement.rarity === 'rare' ? 'blue' : 'green'}-500 to-yellow-500`
      });
    }
  }, [gameState.achievements, addXP, showNotificationMessage]);

  const visitPage = useCallback((page: string) => {
    setGameState(prev => ({
      ...prev,
      visitedPages: prev.visitedPages.includes(page) ? prev.visitedPages : [...prev.visitedPages, page]
    }));
  }, []);

  const collectParticle = useCallback(() => {
    setGameState(prev => ({ ...prev, collectedParticles: prev.collectedParticles + 1 }));
    addXP(10, 'Particle Collection');
  }, [addXP]);

  const completeChallenge = useCallback((challengeId: string) => {
    setGameState(prev => ({
      ...prev,
      completedChallenges: prev.completedChallenges.includes(challengeId) 
        ? prev.completedChallenges 
        : [...prev.completedChallenges, challengeId]
    }));
    addXP(250, 'Challenge Completion');
  }, [addXP]);

  const incrementInteraction = useCallback(() => {
    setGameState(prev => ({ ...prev, totalInteractions: prev.totalInteractions + 1 }));
  }, []);

  const value: GameContextType = {
    gameState,
    addXP,
    unlockAchievement,
    visitPage,
    collectParticle,
    completeChallenge,
    incrementInteraction
  };

  return (
    <GameContext.Provider value={value}>
      {children}
      
      {/* Game Notifications */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -100, scale: 0.8 }}
            className="fixed top-20 right-4 z-50 pointer-events-none"
          >
            <Card className={`bg-gradient-to-r ${showNotification.color || 'from-yellow-500 to-red-500'} border-none shadow-2xl shadow-yellow-500/25`}>
              <CardContent className="p-4 flex items-center gap-3">
                {showNotification.icon && (
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                    className="text-white"
                  >
                    {showNotification.icon}
                  </motion.div>
                )}
                <div className="text-white font-medium">
                  {showNotification.message}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </GameContext.Provider>
  );
}

export function GameHUD() {
  const { gameState } = useGame();
  const [showAchievements, setShowAchievements] = useState(false);
  
  const xpToNextLevel = 1000 - (gameState.xp % 1000);
  const levelProgress = (gameState.xp % 1000) / 1000 * 100;
  
  const unlockedAchievements = gameState.achievements.filter(a => a.unlocked);
  const recentAchievements = unlockedAchievements
    .sort((a, b) => (b.unlockedAt?.getTime() || 0) - (a.unlockedAt?.getTime() || 0))
    .slice(0, 3);

  return (
    <div className="fixed top-20 left-4 z-40 space-y-4">
      {/* Level & XP Display */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-black/80 backdrop-blur-sm border border-yellow-500/30 rounded-lg p-4 min-w-[200px]"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Crown className="h-5 w-5 text-yellow-500" />
            </motion.div>
            <span className="text-white font-bold">Level {gameState.level}</span>
          </div>
          <div className="text-xs text-gray-400">{gameState.xp} XP</div>
        </div>
        
        <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
          <motion.div
            className="bg-gradient-to-r from-yellow-500 to-red-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${levelProgress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        
        <div className="text-xs text-gray-400">
          {xpToNextLevel} XP to Level {gameState.level + 1}
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-black/80 backdrop-blur-sm border border-yellow-500/30 rounded-lg p-4"
      >
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="text-center">
            <div className="text-yellow-500 font-bold">{gameState.collectedParticles}</div>
            <div className="text-gray-400">Particles</div>
          </div>
          <div className="text-center">
            <div className="text-red-500 font-bold">{unlockedAchievements.length}</div>
            <div className="text-gray-400">Achievements</div>
          </div>
        </div>
      </motion.div>

      {/* Achievement Preview */}
      {recentAchievements.length > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-black/80 backdrop-blur-sm border border-yellow-500/30 rounded-lg p-3"
        >
          <div className="text-xs text-gray-400 mb-2">Recent Achievements</div>
          <div className="space-y-2">
            {recentAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-2"
              >
                <div className={`text-${achievement.rarity === 'legendary' ? 'purple' : achievement.rarity === 'epic' ? 'orange' : achievement.rarity === 'rare' ? 'blue' : 'green'}-500`}>
                  {achievement.icon}
                </div>
                <div className="text-xs text-white truncate flex-1">
                  {achievement.title}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* View All Achievements Button */}
      <Button
        onClick={() => setShowAchievements(true)}
        className="bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-500 border border-yellow-500/50 backdrop-blur-sm text-xs px-3 py-2"
      >
        <Trophy className="h-4 w-4 mr-1" />
        View All
      </Button>

      {/* Achievements Modal */}
      <AnimatePresence>
        {showAchievements && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAchievements(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gray-900 border border-yellow-500/30 rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-yellow-500" />
                  Achievements
                </h2>
                <Button
                  onClick={() => setShowAchievements(false)}
                  className="bg-red-500/20 hover:bg-red-500/30 text-red-500"
                >
                  Close
                </Button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {gameState.achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className={`${achievement.unlocked ? 'border-yellow-500/50 bg-gradient-to-br from-yellow-500/10 to-red-500/5' : 'border-gray-700 bg-gray-800/50'} transition-all duration-300`}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`${achievement.unlocked ? `text-${achievement.rarity === 'legendary' ? 'purple' : achievement.rarity === 'epic' ? 'orange' : achievement.rarity === 'rare' ? 'blue' : 'green'}-500` : 'text-gray-500'}`}>
                            {achievement.icon}
                          </div>
                          <div>
                            <div className={`font-bold ${achievement.unlocked ? 'text-white' : 'text-gray-500'}`}>
                              {achievement.title}
                            </div>
                            <Badge className={`text-xs ${achievement.rarity === 'legendary' ? 'bg-purple-500/20 text-purple-500' : achievement.rarity === 'epic' ? 'bg-orange-500/20 text-orange-500' : achievement.rarity === 'rare' ? 'bg-blue-500/20 text-blue-500' : 'bg-green-500/20 text-green-500'}`}>
                              {achievement.rarity}
                            </Badge>
                          </div>
                        </div>
                        <p className={`text-sm ${achievement.unlocked ? 'text-gray-300' : 'text-gray-500'} mb-2`}>
                          {achievement.description}
                        </p>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-yellow-500">+{achievement.xpReward} XP</span>
                          {achievement.unlocked && (
                            <span className="text-xs text-green-500">✓ Unlocked</span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}