import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X, MessageCircle } from "lucide-react";

const WhatsAppPopup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Show popup after 5 seconds if it hasn't been shown already
    const timer = setTimeout(() => {
      if (!hasShown) {
        setShowPopup(true);
        setHasShown(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [hasShown]);

  const handleWhatsAppClick = () => {
    const whatsappMessage = "Hi, I'm interested in Invisible Grills";
    window.open(`https://wa.me/919676107574?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
    setShowPopup(false);
  };

  const handleClose = () => {
    setShowPopup(false);
  };

  return (
    <AnimatePresence>
      {showPopup && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 100 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="fixed bottom-20 right-4 z-50 bg-white rounded-2xl shadow-2xl p-6 max-w-sm border border-gray-100"
          data-testid="whatsapp-popup"
        >
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
            data-testid="popup-close"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Content */}
          <div className="flex items-start space-x-3">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="bg-green-500 rounded-full p-3 flex-shrink-0"
            >
              <MessageCircle className="w-6 h-6 text-white" />
            </motion.div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1 font-poppins">
                Need Help?
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                Send us your query in WhatsApp for instant assistance!
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWhatsAppClick}
                className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-600 transition-colors duration-300 w-full"
                data-testid="popup-whatsapp-button"
              >
                Chat on WhatsApp
              </motion.button>
            </div>
          </div>

          {/* Pulse animation for attention */}
          <motion.div
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(34, 197, 94, 0.4)",
                "0 0 0 20px rgba(34, 197, 94, 0)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="absolute inset-0 rounded-2xl pointer-events-none"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WhatsAppPopup;