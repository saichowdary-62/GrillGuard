import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const AnimatedCounter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef(null);
    const countInView = useInView(countRef, { once: true });

    useEffect(() => {
      if (countInView) {
        let start = 0;
        const end = target;
        const duration = 2000;
        const incrementTime = duration / end;

        const timer = setInterval(() => {
          start += 1;
          setCount(start);
          if (start === end) {
            clearInterval(timer);
          }
        }, incrementTime);

        return () => clearInterval(timer);
      }
    }, [countInView, target]);

    return (
      <div ref={countRef} className="text-3xl font-bold text-primary">
        {count}{suffix}
      </div>
    );
  };

  return (
    <section id="about" className="py-20 bg-gray-50" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-charcoal mb-4 font-poppins" data-testid="about-title">
            About RRV Invisible Grills
          </h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-primary mx-auto mb-8"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            data-testid="about-content"
          >
            <h3 className="text-2xl font-semibold text-charcoal mb-6 font-poppins">
              Experience Excellence in Safety Solutions
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              RRV Invisible Grills stands at the forefront of modern safety solutions in Tirupathi. We specialize in providing high-quality invisible grills that offer uncompromising protection while maintaining the aesthetic appeal of your property.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our invisible grills are crafted using premium marine-grade stainless steel cables that are virtually invisible to the naked eye, ensuring your beautiful views remain unobstructed while providing maximum safety for your family.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-center"
                data-testid="stat-customers"
              >
                <AnimatedCounter target={500} suffix="+" />
                <div className="text-sm text-gray-500 font-medium">Happy Customers</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="text-center"
                data-testid="stat-experience"
              >
                <AnimatedCounter target={5} suffix="+" />
                <div className="text-sm text-gray-500 font-medium">Years Experience</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="text-center"
                data-testid="stat-satisfaction"
              >
                <AnimatedCounter target={100} suffix="%" />
                <div className="text-sm text-gray-500 font-medium">Satisfaction</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            data-testid="about-image"
          >
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Professional invisible grill installation"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
