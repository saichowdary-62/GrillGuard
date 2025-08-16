import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const LoadingScreen = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-charcoal flex items-center justify-center z-50"
      data-testid="loading-screen"
    >
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex flex-col items-center"
      >
        <img 
          src={`data:image/svg+xml,${encodeURIComponent(`
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 120'>
              <defs>
                <linearGradient id='grad1' x1='0%' y1='0%' x2='100%' y2='0%'>
                  <stop offset='0%' style='stop-color:#FF5722;stop-opacity:1' />
                  <stop offset='100%' style='stop-color:#E65100;stop-opacity:1' />
                </linearGradient>
              </defs>
              <g transform='translate(20,20)'>
                <path d='M0,10 L40,0 L80,10 L80,30 L40,40 L0,30 Z' fill='url(#grad1)' opacity='0.9'/>
                <path d='M0,25 L40,15 L80,25 L80,45 L40,55 L0,45 Z' fill='url(#grad1)' opacity='0.7'/>
                <path d='M0,40 L40,30 L80,40 L80,60 L40,70 L0,60 Z' fill='url(#grad1)' opacity='0.5'/>
              </g>
              <text x='100' y='45' font-family='Poppins' font-size='32' font-weight='700' fill='white'>RRV</text>
              <text x='100' y='70' font-family='Roboto' font-size='12' fill='#9E9E9E'>INVISIBLE GRILLS</text>
            </svg>
          `)}`}
          alt="RRV Logo"
          className="w-48 h-32"
        />
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
