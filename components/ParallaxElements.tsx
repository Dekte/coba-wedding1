import React from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

// --- Single Elements ---

export const ParallaxPlanet = ({ yOffset, className, color }: { yOffset: MotionValue<number>, className?: string, color: string }) => {
  return (
    <motion.div style={{ y: yOffset }} className={`absolute rounded-full ${className}`}>
      <div className={`w-full h-full rounded-full border-2 border-black ${color} relative overflow-hidden`}>
         {/* Planet Rings/Texture */}
         <div className="absolute top-1/4 left-0 w-full h-1 bg-black opacity-20 transform -rotate-12"></div>
         <div className="absolute top-2/4 left-0 w-full h-2 bg-black opacity-20 transform -rotate-12"></div>
      </div>
    </motion.div>
  );
};

export const FloatingStar = ({ delay = 0, className }: { delay?: number, className?: string }) => {
  return (
    <motion.div
      animate={{ 
        scale: [1, 1.5, 1],
        rotate: [0, 45, 0],
        opacity: [0.5, 1, 0.5]
      }}
      transition={{ duration: 3, repeat: Infinity, delay }}
      className={`absolute text-yellow-400 ${className}`}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
      </svg>
    </motion.div>
  );
};

// --- Full Page Background System ---

interface BackgroundItemProps {
    top: string;
    left: string;
    size: number;
    speed: number;
    type: 'planet' | 'star';
    color?: string;
}

// Static configuration to ensure consistent rendering between server/client (SSR safe)
const BACKGROUND_ITEMS: BackgroundItemProps[] = [
    { top: '5%', left: '5%', size: 40, speed: 0.2, type: 'planet', color: 'bg-cyan-400' },
    { top: '15%', left: '85%', size: 30, speed: -0.1, type: 'star' },
    { top: '25%', left: '10%', size: 60, speed: 0.3, type: 'planet', color: 'bg-indigo-500' },
    { top: '35%', left: '80%', size: 25, speed: 0.15, type: 'star' },
    { top: '45%', left: '20%', size: 45, speed: -0.2, type: 'planet', color: 'bg-yellow-400' },
    { top: '55%', left: '90%', size: 35, speed: 0.4, type: 'star' },
    { top: '65%', left: '5%', size: 50, speed: 0.1, type: 'planet', color: 'bg-purple-500' },
    { top: '75%', left: '75%', size: 20, speed: -0.1, type: 'star' },
    { top: '85%', left: '15%', size: 40, speed: 0.25, type: 'planet', color: 'bg-pink-400' },
    { top: '95%', left: '85%', size: 30, speed: 0.05, type: 'star' },
    // Extra scattered stars
    { top: '10%', left: '50%', size: 15, speed: 0.05, type: 'star' },
    { top: '40%', left: '40%', size: 20, speed: -0.05, type: 'star' },
    { top: '70%', left: '60%', size: 18, speed: 0.08, type: 'star' },
];

const ParallaxItem: React.FC<{ item: BackgroundItemProps }> = ({ item }) => {
    const { scrollY } = useScroll();
    // Parallax effect: Y moves based on scrollY * speed factor
    const y = useTransform(scrollY, value => value * item.speed);
    
    return (
        <motion.div
            style={{ 
                top: item.top, 
                left: item.left,
                y: y,
                width: item.size, 
                height: item.size 
            }}
            className="absolute pointer-events-none z-0"
        >
            {item.type === 'planet' ? (
                 <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20 + Math.random() * 10, repeat: Infinity, ease: "linear" }}
                    className={`w-full h-full rounded-full border-2 border-black ${item.color} relative overflow-hidden opacity-60 shadow-[4px_4px_0px_rgba(0,0,0,0.2)]`}
                 >
                    {/* Planet texture */}
                    <div className="absolute top-1/4 left-0 w-full h-1 bg-black opacity-20"></div>
                    <div className="absolute bottom-1/4 left-0 w-full h-2 bg-black opacity-20"></div>
                 </motion.div>
            ) : (
                <motion.div
                    animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 0]
                    }}
                    transition={{ duration: 4 + Math.random() * 3, repeat: Infinity }}
                    className="w-full h-full text-indigo-300 opacity-60"
                >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                    </svg>
                </motion.div>
            )}
        </motion.div>
    );
};

export const CosmicBackground = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none h-full w-full">
            {BACKGROUND_ITEMS.map((item, idx) => (
                <ParallaxItem key={idx} item={item} />
            ))}
        </div>
    );
};