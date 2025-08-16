import { motion } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import BenefitsSection from "@/components/BenefitsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import WhatsAppPopup from "@/components/WhatsAppPopup";

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen overflow-x-hidden"
      data-testid="home-page"
    >
      <LoadingScreen />
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <GallerySection />
        <BenefitsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <WhatsAppPopup />
    </motion.div>
  );
};

export default Home;
