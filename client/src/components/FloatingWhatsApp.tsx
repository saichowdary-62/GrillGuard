import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const FloatingWhatsApp = () => {
  const whatsappMessage = "Hi, I'm interested in Invisible Grills";

  return (
    <motion.a
      href={`https://wa.me/919676107574?text=${encodeURIComponent(whatsappMessage)}`}
      className="fixed bottom-6 right-6 z-50"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        y: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      data-testid="floating-whatsapp"
    >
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
        className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-all duration-300"
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </motion.div>
    </motion.a>
  );
};

export default FloatingWhatsApp;
