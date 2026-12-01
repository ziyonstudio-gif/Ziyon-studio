import { motion } from 'motion/react';

export function FloatingShapes() {
  const shapes = [
    { id: 1, type: 'triangle', size: 40, x: '10%', y: '20%', delay: 0 },
    { id: 2, type: 'circle', size: 60, x: '80%', y: '30%', delay: 1 },
    { id: 3, type: 'square', size: 30, x: '20%', y: '70%', delay: 2 },
    { id: 4, type: 'triangle', size: 25, x: '70%', y: '80%', delay: 0.5 },
    { id: 5, type: 'circle', size: 35, x: '90%', y: '60%', delay: 1.5 },
    { id: 6, type: 'square', size: 50, x: '5%', y: '50%', delay: 2.5 },
  ];

  const renderShape = (shape: any) => {
    const baseProps = {
      className: `absolute opacity-20`,
      style: {
        left: shape.x,
        top: shape.y,
        width: shape.size,
        height: shape.size,
      },
      animate: {
        y: [0, -20, 0],
        rotate: [0, 180, 360],
        scale: [1, 1.1, 1],
      },
      transition: {
        duration: 8 + shape.delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay: shape.delay,
      },
    };

    switch (shape.type) {
      case 'triangle':
        return (
          <motion.div
            key={shape.id}
            {...baseProps}
            className={`${baseProps.className} border-l-[${shape.size/2}px] border-r-[${shape.size/2}px] border-b-[${shape.size}px] border-l-transparent border-r-transparent border-b-yellow-500`}
          />
        );
      case 'circle':
        return (
          <motion.div
            key={shape.id}
            {...baseProps}
            className={`${baseProps.className} rounded-full bg-red-500`}
          />
        );
      case 'square':
        return (
          <motion.div
            key={shape.id}
            {...baseProps}
            className={`${baseProps.className} bg-yellow-500 transform rotate-45`}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {shapes.map(renderShape)}
      
      {/* Additional animated elements */}
      <motion.div
        className="absolute w-2 h-2 bg-yellow-500 rounded-full opacity-60"
        style={{ left: '15%', top: '40%' }}
        animate={{
          scale: [1, 2, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute w-1 h-1 bg-red-500 rounded-full opacity-40"
        style={{ left: '60%', top: '20%' }}
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute w-3 h-3 bg-yellow-500 rounded-full opacity-30"
        style={{ left: '85%', top: '75%' }}
        animate={{
          rotate: [0, 360],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}