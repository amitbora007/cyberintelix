import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  Eye,
  Users,
  Award,
  Zap,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import ResponsiveParallax from "../components/ResponsiveParallax";

const Home = () => {
  const services = [
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Penetration Testing",
      description:
        "Comprehensive security assessments to identify vulnerabilities before attackers do.",
      features: [
        "Network Security Testing",
        "Web Application Testing",
        "Mobile App Security",
        "Social Engineering Tests",
      ],
    },
    {
      icon: <Lock className="w-12 h-12" />,
      title: "Security Audits",
      description:
        "In-depth analysis of your security infrastructure and compliance requirements.",
      features: [
        "Compliance Audits",
        "Risk Assessment",
        "Policy Review",
        "Security Framework Analysis",
      ],
    },
    {
      icon: <Eye className="w-12 h-12" />,
      title: "Incident Response",
      description:
        "24/7 rapid response to security incidents and breach containment.",
      features: [
        "Immediate Response",
        "Forensic Analysis",
        "Damage Assessment",
        "Recovery Planning",
      ],
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Security Training",
      description:
        "Comprehensive cybersecurity education for your team and organization.",
      features: [
        "Awareness Training",
        "Phishing Simulations",
        "Security Best Practices",
        "Certification Prep",
      ],
    },
  ];

  const stats = [
    {
      number: "500+",
      label: "Security Assessments Completed",
      icon: <Shield />,
    },
    { number: "99.9%", label: "Threat Detection Rate", icon: <Eye /> },
    { number: "24/7", label: "Monitoring & Support", icon: <Zap /> },
    { number: "150+", label: "Satisfied Clients", icon: <Award /> },
  ];

  return (
    <div className="home-page">
      {/* Hero Section with Parallax */}
      <ResponsiveParallax
        bgImage="/cyberintelix_home.png"
        strength={300}
        mobileClassName="mobile-hero-bg min-h-screen flex items-center justify-center"
        height="100vh"
      >
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="glitch neon-glow mb-4" data-text="CyberIntelix">
            CyberIntelix
          </h1>
          <h2 className="responsive-hero-title font-bold mb-6 bg-gradient-to-r from-primary-color to-secondary-color bg-clip-text text-transparent">
            Securing Your Digital Future
          </h2>
          <p className="responsive-text enhanced-secondary-text mb-8 leading-relaxed">
            Advanced cybersecurity solutions to protect your business from
            evolving threats. We combine cutting-edge technology with expert
            knowledge to secure your digital assets.
          </p>
          <div
            className="responsive-flex responsive-flex-col justify-center items-center"
            style={{ gap: "2rem" }}
          >
            <Link
              to="/contact"
              className="responsive-btn cyber-button responsive-text-lg px-8 py-4"
            >
              Get Protected Now
              <ArrowRight
                className="w-5 h-5 inline-block"
                style={{ marginLeft: "0.5rem" }}
              />
            </Link>
            <Link
              to="/services"
              className="text-primary-color hover:text-text-primary transition-colors border-b-2 border-transparent hover:border-primary-color pb-1 responsive-text-lg font-semibold"
              style={{ marginTop: "1rem" }}
            >
              Explore Our Services
            </Link>
          </div>
        </motion.div>
      </ResponsiveParallax>

      {/* Services Section */}
      <section className="section-padding bg-gradient-to-b from-darker-bg to-dark-bg">
        <div className="responsive-container">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 services-title">
              Our Services
            </h2>
            <p className="text-xl enhanced-secondary-text max-w-3xl mx-auto">
              Comprehensive cybersecurity solutions tailored to protect your
              organization from the most sophisticated threats in the digital
              landscape.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className="card group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="text-primary-color neon-glow group-hover:text-secondary-color transition-colors duration-300">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold enhanced-text mb-3 group-hover:text-primary-color transition-colors">
                      {service.title}
                    </h3>
                    <p className="enhanced-secondary-text leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <ul
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center space-x-2 enhanced-secondary-text"
                    >
                      <CheckCircle className="w-4 h-4 text-accent-color" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section with Parallax */}
      <ResponsiveParallax
        blur={{ min: -10, max: 10 }}
        strength={300}
        className="py-24 relative"
        style={{
          background:
            "linear-gradient(45deg, #000000 0%, #0a0a0a 50%, #111111 100%)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(0, 255, 255, 0.05)" }}
        ></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 services-title">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl enhanced-secondary-text max-w-3xl mx-auto">
              Our proven track record speaks for itself. We've helped hundreds
              of organizations strengthen their cybersecurity posture.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center p-6 rounded-lg bg-card-bg border border-primary-color border-opacity-20 hover:border-opacity-60 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="text-primary-color neon-glow mb-4 flex justify-center">
                  {React.cloneElement(stat.icon, { className: "w-12 h-12" })}
                </div>
                <h3 className="text-4xl font-bold services-title">
                  {stat.number}
                </h3>
                <p
                  className="enhanced-secondary-text"
                  style={{ marginTop: "0.5rem" }}
                >
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </ResponsiveParallax>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary-color to-secondary-color relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 services-title">
              Ready to Secure Your Business?
            </h2>
            <p
              className="text-xl enhanced-secondary-text"
              style={{ marginBottom: "2.5rem" }}
            >
              Don't wait for a security breach. Take action now and protect your
              digital assets with our comprehensive cybersecurity solutions.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="cyber-button">
                Start Your Security Assessment
              </Link>
              <Link to="/about" className="hero-link">
                Learn More About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
