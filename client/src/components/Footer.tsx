import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-gray-400" data-testid="footer-text">
            © 2025 RRV Invisible Grills | Powered by Ropebit
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
