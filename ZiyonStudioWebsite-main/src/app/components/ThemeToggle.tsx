import { motion } from 'motion/react';
import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useState, useEffect } from 'react';

interface ThemeToggleProps {
  variant?: 'default' | 'compact';
  showLabels?: boolean;
}

export function ThemeToggle({ variant = 'default', showLabels = false }: ThemeToggleProps) {
  const { theme, actualTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Ensure component is mounted before rendering to avoid hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={`${
        variant === 'compact' 
          ? 'w-10 h-10' 
          : 'w-12 h-12'
      } bg-gray-800/50 rounded-lg animate-pulse`} />
    );
  }

  const themes = [
    { key: 'light' as const, icon: Sun, label: 'Light' },
    { key: 'dark' as const, icon: Moon, label: 'Dark' },
    { key: 'system' as const, icon: Monitor, label: 'System' },
  ];

  const currentThemeIndex = themes.findIndex(t => t.key === theme);
  
  const handleToggle = () => {
    const nextIndex = (currentThemeIndex + 1) % themes.length;
    setTheme(themes[nextIndex].key);
  };

  const currentTheme = themes[currentThemeIndex];
  const CurrentIcon = currentTheme.icon;

  if (variant === 'compact') {
    return (
      <motion.button
        onClick={handleToggle}
        className={`
          relative w-10 h-10 rounded-lg backdrop-blur-sm transition-all duration-300
          ${actualTheme === 'dark' 
            ? 'bg-gray-800/80 hover:bg-gray-700/80 border border-gray-600/50' 
            : 'bg-white/80 hover:bg-gray-100/80 border border-gray-300/50'
          }
          hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary/50
          min-h-[44px] min-w-[44px]
        `}
        whileTap={{ scale: 0.95 }}
        title={`Switch to ${themes[(currentThemeIndex + 1) % themes.length].label} mode`}
      >
        <motion.div
          key={theme}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 180 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex items-center justify-center w-full h-full"
        >
          <CurrentIcon 
            className={`w-5 h-5 ${
              actualTheme === 'dark' ? 'text-yellow-400' : 'text-gray-700'
            }`} 
          />
        </motion.div>
        
        {/* Ambient glow effect */}
        <motion.div
          className={`absolute inset-0 rounded-lg opacity-0 ${
            actualTheme === 'dark' 
              ? 'bg-yellow-500/20' 
              : 'bg-blue-500/20'
          }`}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
      </motion.button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {showLabels && (
        <span className={`text-sm font-medium ${
          actualTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
        }`}>
          Theme
        </span>
      )}
      
      <motion.div
        className={`
          relative p-1 rounded-xl backdrop-blur-sm transition-all duration-300
          ${actualTheme === 'dark' 
            ? 'bg-gray-800/80 border border-gray-600/50' 
            : 'bg-white/80 border border-gray-300/50'
          }
        `}
        layout
      >
        <div className="flex items-center gap-1">
          {themes.map((themeOption, index) => {
            const Icon = themeOption.icon;
            const isActive = theme === themeOption.key;
            
            return (
              <motion.button
                key={themeOption.key}
                onClick={() => setTheme(themeOption.key)}
                className={`
                  relative p-2 rounded-lg transition-all duration-200 min-h-[44px] min-w-[44px]
                  ${isActive 
                    ? actualTheme === 'dark'
                      ? 'text-yellow-400 bg-yellow-500/10' 
                      : 'text-blue-600 bg-blue-500/10'
                    : actualTheme === 'dark'
                      ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
                  }
                  focus:outline-none focus:ring-2 focus:ring-primary/50
                `}
                whileTap={{ scale: 0.95 }}
                title={`${themeOption.label} mode`}
              >
                <motion.div
                  animate={isActive ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon className="w-4 h-4" />
                </motion.div>
                
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="theme-indicator"
                    className={`absolute inset-0 rounded-lg ${
                      actualTheme === 'dark' 
                        ? 'bg-yellow-500/20 border border-yellow-500/30' 
                        : 'bg-blue-500/20 border border-blue-500/30'
                    }`}
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
        
        {/* Background glow */}
        <motion.div
          className={`absolute inset-0 rounded-xl opacity-0 ${
            actualTheme === 'dark' 
              ? 'bg-yellow-500/10' 
              : 'bg-blue-500/10'
          }`}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
      
      {showLabels && (
        <motion.span
          key={currentTheme.label}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className={`text-sm font-medium ${
            actualTheme === 'dark' ? 'text-yellow-400' : 'text-blue-600'
          }`}
        >
          {currentTheme.label}
        </motion.span>
      )}
    </div>
  );
}