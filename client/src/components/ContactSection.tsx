import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Phone, MapPin } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const whatsappMessage = "Hi, I'm interested in Invisible Grills";
  const phoneNumbers = ["+919676107574", "+918978924164"];

  return (
    <section id="contact" className="py-20 bg-charcoal text-white" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 font-poppins" data-testid="contact-title">Get In Touch</h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-primary mx-auto mb-8"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-300 max-w-2xl mx-auto"
          >
            Ready to secure your home with invisible grills? Contact us for a free consultation and quote.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* WhatsApp Contact */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="text-center p-8 bg-gray-800/50 rounded-2xl hover:bg-gray-800 transition-all duration-300"
            data-testid="contact-whatsapp"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <MessageCircle className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-xl font-semibold mb-4 font-poppins">WhatsApp</h3>
            <p className="text-gray-300 mb-4">Quick response guaranteed</p>
            <motion.a
              href={`https://wa.me/919676107574?text=${encodeURIComponent(whatsappMessage)}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition-colors duration-300 font-semibold"
              data-testid="whatsapp-link"
            >
              Chat Now
            </motion.a>
          </motion.div>

          {/* Phone Contacts */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="text-center p-8 bg-gray-800/50 rounded-2xl hover:bg-gray-800 transition-all duration-300"
            data-testid="contact-phone"
          >
            <motion.div
              animate={{
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.5,
              }}
              className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Phone className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-xl font-semibold mb-4 font-poppins">Phone</h3>
            {phoneNumbers.map((number, index) => (
              <p key={index} className="text-gray-300 mb-2">
                <motion.a
                  href={`tel:${number}`}
                  whileHover={{ color: "#FF5722" }}
                  className="hover:text-primary transition-colors duration-300"
                  data-testid={`phone-link-${index}`}
                >
                  {number}
                </motion.a>
              </p>
            ))}
            <p className="text-gray-400 text-sm mt-4">Available 9 AM - 8 PM</p>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="text-center p-8 bg-gray-800/50 rounded-2xl hover:bg-gray-800 transition-all duration-300"
            data-testid="contact-location"
          >
            <motion.div
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 1,
              }}
              className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <MapPin className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-xl font-semibold mb-4 font-poppins">Location</h3>
            <p className="text-gray-300 mb-4">Tirupathi</p>
            <p className="text-gray-400 text-sm">Serving entire Tirupathi area</p>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center bg-primary/10 rounded-2xl p-8"
          data-testid="contact-cta"
        >
          <h3 className="text-2xl font-bold mb-4 font-poppins">Ready to Get Started?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Get your free consultation today. Our expert team will assess your requirements and provide the best invisible grill solution for your property.
          </p>
          <motion.a
            href={`https://wa.me/919676107574?text=${encodeURIComponent(whatsappMessage)}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(255, 87, 34, 0.4)",
                "0 0 0 20px rgba(255, 87, 34, 0)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="inline-block bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-secondary transition-all duration-300"
            data-testid="cta-quote-final"
          >
            Get Free Quote Now
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
