import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "@assets/rrv_1755316095043.jpg";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-lg" : "bg-white/95 backdrop-blur-sm"
      }`}
      data-testid="navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center cursor-pointer space-x-3"
            onClick={() => scrollToSection("hero")}
            data-testid="logo"
          >
            <img
              src={logoImage}
              alt="RRV Logo"
              className="h-12 w-auto rounded-md"
            />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-charcoal font-poppins leading-tight">
                RRV Invisible Grills
              </h1>
            </div>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {[
                { name: "Home", id: "hero" },
                { name: "About", id: "about" },
                { name: "Gallery", id: "gallery" },
                { name: "Benefits", id: "benefits" },
              ].map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ y: -2 }}
                  className="text-gray-700 hover:text-primary transition-colors duration-300 font-medium font-poppins"
                  onClick={() => scrollToSection(item.id)}
                  data-testid={`nav-${item.id}`}
                >
                  {item.name}
                </motion.button>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-6 py-2 rounded-full hover:bg-secondary transition-all duration-300 font-medium font-poppins"
                onClick={() => scrollToSection("contact")}
                data-testid="nav-contact"
              >
                Contact
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-button"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <motion.div
                animate={{
                  rotate: isMobileMenuOpen ? 45 : 0,
                  y: isMobileMenuOpen ? 8 : 0,
                }}
                className="w-6 h-0.5 bg-gray-700 transition-all"
              />
              <motion.div
                animate={{
                  opacity: isMobileMenuOpen ? 0 : 1,
                }}
                className="w-6 h-0.5 bg-gray-700 transition-all"
              />
              <motion.div
                animate={{
                  rotate: isMobileMenuOpen ? -45 : 0,
                  y: isMobileMenuOpen ? -8 : 0,
                }}
                className="w-6 h-0.5 bg-gray-700 transition-all"
              />
            </div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="md:hidden absolute top-16 right-0 w-full bg-white shadow-lg"
            data-testid="mobile-menu"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                { name: "Home", id: "hero" },
                { name: "About", id: "about" },
                { name: "Gallery", id: "gallery" },
                { name: "Benefits", id: "benefits" },
              ].map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ x: 10 }}
                  className="block w-full text-left px-3 py-2 text-gray-700 hover:text-primary transition-colors duration-300 font-medium font-poppins"
                  onClick={() => scrollToSection(item.id)}
                  data-testid={`mobile-nav-${item.id}`}
                >
                  {item.name}
                </motion.button>
              ))}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="block w-full bg-primary text-white rounded-lg mx-3 py-2 text-center font-medium font-poppins hover:bg-secondary transition-all duration-300"
                onClick={() => scrollToSection("contact")}
                data-testid="mobile-nav-contact"
              >
                Contact
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;
