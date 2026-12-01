import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGame } from './GameSystem';
import { 
  Palette, 
  Eye, 
  Layers, 
  Move, 
  RotateCcw, 
  Zap, 
  Target, 
  Trophy,
  X,
  Check,
  Shuffle
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'color-match' | 'layout-puzzle' | 'design-sequence' | 'pattern-memory';
  difficulty: 'easy' | 'medium' | 'hard';
  xpReward: number;
  timeLimit?: number;
  completed: boolean;
}

interface ColorMatchGame {
  targetColor: string;
  options: string[];
  correctIndex: number;
}

interface LayoutPuzzle {
  pieces: Array<{
    id: string;
    type: 'rectangle' | 'circle' | 'triangle';
    color: string;
    size: number;
    position: { x: number; y: number };
    targetPosition: { x: number; y: number };
  }>;
}

export function DesignChallenges() {
  const { gameState, completeChallenge, addXP } = useGame();
  const [showChallenges, setShowChallenges] = useState(false);
  const [activeChallenge, setActiveChallenge] = useState<Challenge | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [gameState2, setGameState2] = useState<any>(null);

  const challenges: Challenge[] = [
    {
      id: 'color_harmony',
      title: 'Color Harmony Master',
      description: 'Match complementary colors to create perfect harmony',
      type: 'color-match',
      difficulty: 'easy',
      xpReward: 100,
      timeLimit: 30,
      completed: gameState.completedChallenges.includes('color_harmony')
    },
    {
      id: 'layout_balance',
      title: 'Layout Balance Pro',
      description: 'Arrange elements to create visual balance',
      type: 'layout-puzzle',
      difficulty: 'medium',
      xpReward: 200,
      timeLimit: 45,
      completed: gameState.completedChallenges.includes('layout_balance')
    },
    {
      id: 'design_sequence',
      title: 'Design Sequence Expert',
      description: 'Complete the design pattern sequence',
      type: 'design-sequence',
      difficulty: 'medium',
      xpReward: 150,
      timeLimit: 60,
      completed: gameState.completedChallenges.includes('design_sequence')
    },
    {
      id: 'pattern_memory',
      title: 'Pattern Memory Genius',
      description: 'Remember and recreate complex design patterns',
      type: 'pattern-memory',
      difficulty: 'hard',
      xpReward: 300,
      timeLimit: 90,
      completed: gameState.completedChallenges.includes('pattern_memory')
    }
  ];

  // Timer effect
  useEffect(() => {
    if (activeChallenge && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (activeChallenge && timeLeft === 0) {
      // Time's up!
      handleChallengeEnd(false);
    }
  }, [timeLeft, activeChallenge]);

  const startChallenge = (challenge: Challenge) => {
    setActiveChallenge(challenge);
    setTimeLeft(challenge.timeLimit || 60);
    initializeGameState(challenge);
  };

  const initializeGameState = (challenge: Challenge) => {
    switch (challenge.type) {
      case 'color-match':
        initializeColorMatch();
        break;
      case 'layout-puzzle':
        initializeLayoutPuzzle();
        break;
      case 'design-sequence':
        initializeDesignSequence();
        break;
      case 'pattern-memory':
        initializePatternMemory();
        break;
    }
  };

  const initializeColorMatch = () => {
    const colors = [
      { name: 'Red', hex: '#FF0000' },
      { name: 'Blue', hex: '#0000FF' },
      { name: 'Green', hex: '#00FF00' },
      { name: 'Yellow', hex: '#FFFF00' },
      { name: 'Purple', hex: '#800080' },
      { name: 'Orange', hex: '#FFA500' },
      { name: 'Cyan', hex: '#00FFFF' },
      { name: 'Magenta', hex: '#FF00FF' }
    ];

    const targetColor = colors[Math.floor(Math.random() * colors.length)];
    const shuffledColors = [...colors].sort(() => Math.random() - 0.5).slice(0, 4);
    
    if (!shuffledColors.includes(targetColor)) {
      shuffledColors[0] = targetColor;
    }
    
    const correctIndex = shuffledColors.indexOf(targetColor);

    setGameState2({
      type: 'color-match',
      targetColor: targetColor.hex,
      targetColorName: targetColor.name,
      options: shuffledColors.map(c => c.hex),
      optionNames: shuffledColors.map(c => c.name),
      correctIndex,
      selectedIndex: -1,
      score: 0
    });
  };

  const initializeLayoutPuzzle = () => {
    const pieces = [
      {
        id: '1',
        type: 'rectangle' as const,
        color: '#FFD700',
        size: 60,
        position: { x: 50, y: 50 },
        targetPosition: { x: 200, y: 100 }
      },
      {
        id: '2',
        type: 'circle' as const,
        color: '#FF0000',
        size: 40,
        position: { x: 100, y: 200 },
        targetPosition: { x: 300, y: 150 }
      },
      {
        id: '3',
        type: 'triangle' as const,
        color: '#00FF00',
        size: 50,
        position: { x: 250, y: 50 },
        targetPosition: { x: 150, y: 250 }
      }
    ];

    setGameState2({
      type: 'layout-puzzle',
      pieces,
      selectedPiece: null,
      score: 0
    });
  };

  const initializeDesignSequence = () => {
    const patterns = [
      ['red', 'blue', 'red', 'blue', '?'],
      ['circle', 'square', 'circle', 'square', '?'],
      ['small', 'medium', 'large', 'small', '?'],
      ['yellow', 'green', 'blue', 'yellow', '?']
    ];

    const selectedPattern = patterns[Math.floor(Math.random() * patterns.length)];
    const options = getSequenceOptions(selectedPattern);

    setGameState2({
      type: 'design-sequence',
      pattern: selectedPattern,
      options,
      correctAnswer: getCorrectSequenceAnswer(selectedPattern),
      selectedAnswer: null,
      score: 0
    });
  };

  const initializePatternMemory = () => {
    const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF'];
    const patternLength = 6;
    const pattern = Array.from({ length: patternLength }, () => 
      colors[Math.floor(Math.random() * colors.length)]
    );

    setGameState2({
      type: 'pattern-memory',
      pattern,
      userPattern: [],
      showPattern: true,
      phase: 'memorize', // memorize, input, result
      score: 0
    });

    // Hide pattern after 3 seconds
    setTimeout(() => {
      setGameState2((prev: any) => ({
        ...prev,
        showPattern: false,
        phase: 'input'
      }));
    }, 3000);
  };

  const getSequenceOptions = (pattern: string[]) => {
    const lastItem = pattern[pattern.length - 2];
    const options = [lastItem];
    
    // Add some random options
    const allOptions = ['red', 'blue', 'green', 'yellow', 'circle', 'square', 'triangle', 'small', 'medium', 'large'];
    while (options.length < 4) {
      const randomOption = allOptions[Math.floor(Math.random() * allOptions.length)];
      if (!options.includes(randomOption)) {
        options.push(randomOption);
      }
    }
    
    return options.sort(() => Math.random() - 0.5);
  };

  const getCorrectSequenceAnswer = (pattern: string[]) => {
    // Simple pattern recognition - return the second-to-last item for alternating patterns
    return pattern[pattern.length - 2];
  };

  const handleChallengeEnd = (success: boolean) => {
    if (success && activeChallenge) {
      completeChallenge(activeChallenge.id);
      addXP(activeChallenge.xpReward, `Challenge: ${activeChallenge.title}`);
    }
    
    setActiveChallenge(null);
    setGameState2(null);
    setTimeLeft(0);
  };

  const handleColorMatch = (selectedIndex: number) => {
    if (!gameState2 || gameState2.type !== 'color-match') return;

    const isCorrect = selectedIndex === gameState2.correctIndex;
    if (isCorrect) {
      handleChallengeEnd(true);
    } else {
      setGameState2((prev: any) => ({
        ...prev,
        selectedIndex,
        score: Math.max(0, prev.score - 10)
      }));
    }
  };

  const handleLayoutPuzzle = (pieceId: string, newPosition: { x: number; y: number }) => {
    if (!gameState2 || gameState2.type !== 'layout-puzzle') return;

    const updatedPieces = gameState2.pieces.map((piece: any) =>
      piece.id === pieceId ? { ...piece, position: newPosition } : piece
    );

    const allInPlace = updatedPieces.every((piece: any) => {
      const dx = Math.abs(piece.position.x - piece.targetPosition.x);
      const dy = Math.abs(piece.position.y - piece.targetPosition.y);
      return dx < 30 && dy < 30;
    });

    setGameState2((prev: any) => ({
      ...prev,
      pieces: updatedPieces,
      score: allInPlace ? 100 : prev.score
    }));

    if (allInPlace) {
      handleChallengeEnd(true);
    }
  };

  const handleSequenceAnswer = (answer: string) => {
    if (!gameState2 || gameState2.type !== 'design-sequence') return;

    const isCorrect = answer === gameState2.correctAnswer;
    if (isCorrect) {
      handleChallengeEnd(true);
    } else {
      setGameState2((prev: any) => ({
        ...prev,
        selectedAnswer: answer,
        score: Math.max(0, prev.score - 20)
      }));
    }
  };

  const handlePatternInput = (color: string) => {
    if (!gameState2 || gameState2.type !== 'pattern-memory' || gameState2.phase !== 'input') return;

    const newUserPattern = [...gameState2.userPattern, color];
    const isCorrectSoFar = newUserPattern.every((c: string, i: number) => c === gameState2.pattern[i]);

    if (!isCorrectSoFar) {
      // Wrong color
      setGameState2((prev: any) => ({
        ...prev,
        phase: 'result',
        score: 0
      }));
      setTimeout(() => handleChallengeEnd(false), 1000);
      return;
    }

    setGameState2((prev: any) => ({
      ...prev,
      userPattern: newUserPattern
    }));

    if (newUserPattern.length === gameState2.pattern.length) {
      // Completed successfully
      handleChallengeEnd(true);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500/20 text-green-500';
      case 'medium': return 'bg-yellow-500/20 text-yellow-500';
      case 'hard': return 'bg-red-500/20 text-red-500';
      default: return 'bg-gray-500/20 text-gray-500';
    }
  };

  const renderGame = () => {
    if (!gameState2 || !activeChallenge) return null;

    switch (gameState2.type) {
      case 'color-match':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-white mb-4">Match this color:</p>
              <div 
                className="w-24 h-24 mx-auto rounded-lg border-2 border-white/20"
                style={{ backgroundColor: gameState2.targetColor }}
              />
              <p className="text-gray-300 mt-2">{gameState2.targetColorName}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {gameState2.options.map((color: string, index: number) => (
                <button
                  key={index}
                  onClick={() => handleColorMatch(index)}
                  className={`w-full h-16 rounded-lg border-2 transition-all duration-200 ${
                    gameState2.selectedIndex === index 
                      ? 'border-red-500 scale-95' 
                      : 'border-white/20 hover:border-yellow-500 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        );

      case 'design-sequence':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-white mb-4">Complete the pattern:</p>
              <div className="flex justify-center gap-2 mb-6">
                {gameState2.pattern.map((item: string, index: number) => (
                  <div
                    key={index}
                    className={`w-12 h-12 rounded-lg border-2 border-white/20 flex items-center justify-center text-white font-bold ${
                      item === '?' ? 'bg-gray-700 text-yellow-500' : 'bg-gradient-to-br from-yellow-500/20 to-red-500/20'
                    }`}
                  >
                    {item === '?' ? '?' : item.charAt(0).toUpperCase()}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {gameState2.options.map((option: string, index: number) => (
                <Button
                  key={index}
                  onClick={() => handleSequenceAnswer(option)}
                  className={`h-12 ${
                    gameState2.selectedAnswer === option 
                      ? 'bg-red-500/20 text-red-500 border-red-500' 
                      : 'bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/30'
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
        );

      case 'pattern-memory':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-white mb-4">
                {gameState2.phase === 'memorize' && 'Memorize this pattern:'}
                {gameState2.phase === 'input' && 'Recreate the pattern:'}
                {gameState2.phase === 'result' && 'Result:'}
              </p>
              
              <div className="flex justify-center gap-2 mb-6">
                {gameState2.pattern.map((color: string, index: number) => (
                  <div
                    key={index}
                    className={`w-8 h-8 rounded border-2 border-white/20 ${
                      gameState2.showPattern || gameState2.phase === 'result' ? '' : 'bg-gray-700'
                    }`}
                    style={{ 
                      backgroundColor: gameState2.showPattern || gameState2.phase === 'result' ? color : undefined 
                    }}
                  />
                ))}
              </div>

              {gameState2.phase === 'input' && (
                <div className="flex justify-center gap-2 mb-4">
                  {gameState2.userPattern.map((color: string, index: number) => (
                    <div
                      key={index}
                      className="w-8 h-8 rounded border-2 border-white/20"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                  {Array.from({ length: gameState2.pattern.length - gameState2.userPattern.length }).map((_, index) => (
                    <div
                      key={index + gameState2.userPattern.length}
                      className="w-8 h-8 rounded border-2 border-white/20 bg-gray-700"
                    />
                  ))}
                </div>
              )}
            </div>
            
            {gameState2.phase === 'input' && (
              <div className="grid grid-cols-3 gap-4">
                {['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF'].map((color, index) => (
                  <button
                    key={index}
                    onClick={() => handlePatternInput(color)}
                    className="w-full h-12 rounded-lg border-2 border-white/20 hover:border-yellow-500 transition-all duration-200"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            )}
          </div>
        );

      default:
        return <div className="text-white">Game not implemented</div>;
    }
  };

  return (
    <>
      {/* Challenge trigger button */}
      <motion.button
        onClick={() => setShowChallenges(true)}
        className="fixed bottom-20 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform duration-200 z-30"
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.5 }}
      >
        <Target className="h-6 w-6" />
      </motion.button>

      {/* Challenges list modal */}
      <AnimatePresence>
        {showChallenges && !activeChallenge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowChallenges(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gray-900 border border-purple-500/30 rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Target className="h-6 w-6 text-purple-500" />
                  Design Challenges
                </h2>
                <Button
                  onClick={() => setShowChallenges(false)}
                  className="bg-red-500/20 hover:bg-red-500/30 text-red-500"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="grid gap-4">
                {challenges.map((challenge, index) => (
                  <motion.div
                    key={challenge.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className={`${challenge.completed ? 'border-green-500/50 bg-gradient-to-br from-green-500/10 to-blue-500/5' : 'border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-pink-500/5'} hover:border-purple-500/60 transition-all duration-300`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg text-white flex items-center gap-2">
                            <Palette className="h-5 w-5 text-purple-500" />
                            {challenge.title}
                          </CardTitle>
                          <div className="flex items-center gap-2">
                            <Badge className={getDifficultyColor(challenge.difficulty)}>
                              {challenge.difficulty}
                            </Badge>
                            {challenge.completed && (
                              <Badge className="bg-green-500/20 text-green-500">
                                <Check className="h-3 w-3 mr-1" />
                                Done
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-300 mb-4">{challenge.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm">
                            <span className="text-yellow-500">+{challenge.xpReward} XP</span>
                            {challenge.timeLimit && (
                              <span className="text-gray-400">⏱️ {challenge.timeLimit}s</span>
                            )}
                          </div>
                          <Button
                            onClick={() => startChallenge(challenge)}
                            disabled={challenge.completed}
                            className={`${
                              challenge.completed 
                                ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                                : 'bg-purple-500 hover:bg-purple-600 text-white'
                            }`}
                          >
                            {challenge.completed ? 'Completed' : 'Start Challenge'}
                          </Button>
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

      {/* Active challenge modal */}
      <AnimatePresence>
        {activeChallenge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gray-900 border border-purple-500/30 rounded-lg p-6 max-w-md w-full"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">{activeChallenge.title}</h3>
                <Button
                  onClick={() => handleChallengeEnd(false)}
                  className="bg-red-500/20 hover:bg-red-500/30 text-red-500 p-2"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Timer */}
              <div className="flex items-center justify-between mb-6">
                <div className="text-sm text-gray-400">
                  Time: <span className="text-white font-mono">{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                </div>
                <div className="text-sm text-gray-400">
                  XP Reward: <span className="text-yellow-500">+{activeChallenge.xpReward}</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
                <motion.div
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                  initial={{ width: '100%' }}
                  animate={{ width: `${(timeLeft / (activeChallenge.timeLimit || 60)) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {/* Game content */}
              <div className="mb-6">
                {renderGame()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}