import { motion } from 'motion/react';
import { FileText, Calculator, Zap, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

interface QuotationSystemProps {
  onPageChange?: (page: string) => void;
}

export function QuotationSystem({ onPageChange }: QuotationSystemProps) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }} 
      whileTap={{ scale: 0.98 }}
      className="w-full sm:w-auto"
    >
      <Button
        onClick={() => onPageChange?.('quote')}
        size="lg"
        className="relative w-full sm:w-auto group overflow-hidden bg-gradient-to-r from-amber-500 via-amber-600 to-red-600 hover:from-amber-600 hover:via-red-600 hover:to-purple-600 text-white border-0 shadow-2xl hover:shadow-amber-500/25 transition-all duration-500 px-6 py-4 sm:px-8 sm:py-4 text-base sm:text-lg font-bold rounded-xl min-h-[56px] sm:min-h-[64px]"
      >
        {/* Animated Background Shine */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
        
        {/* Floating Sparkles */}
        <motion.div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${15 + i * 12}%`,
                top: `${20 + (i % 2) * 40}%`,
              }}
              animate={{
                scale: [0, 1.5, 0],
                opacity: [0, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.div>
        
        <span className="relative flex items-center justify-center gap-3">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <Calculator className="h-5 w-5 sm:h-6 sm:w-6" />
          </motion.div>
          
          <span className="hidden sm:inline">Get Custom Quote</span>
          <span className="sm:hidden">Get Quote</span>
          
          <motion.div
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </motion.div>
        </span>

        {/* Pulse Ring */}
        <motion.div
          className="absolute inset-0 border-2 border-white/50 rounded-xl"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </Button>
    </motion.div>
  );
}