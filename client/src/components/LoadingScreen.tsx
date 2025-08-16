import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import logoImage from "@assets/rrv_1755316095043.jpg";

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
          src={logoImage}
          alt="RRV Logo"
          className="w-48 h-48 object-contain rounded-2xl"
        />
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
