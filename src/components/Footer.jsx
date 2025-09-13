import React from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Services",
      links: [
        { label: "Penetration Testing", href: "/services#penetration-testing" },
        { label: "Security Audits", href: "/services#security-audits" },
        { label: "Incident Response", href: "/services#incident-response" },
        { label: "Security Training", href: "/services#security-training" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Our Team", href: "/about#team" },
        { label: "Careers", href: "/contact" },
        { label: "Privacy Policy", href: "/privacy" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Blog", href: "/blog" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "White Papers", href: "/resources" },
        { label: "Security Tips", href: "/security-tips" },
      ],
    },
  ];

  const socialLinks = [
    { icon: <Github size={20} />, href: "#", label: "GitHub" },
    { icon: <Twitter size={20} />, href: "#", label: "Twitter" },
    { icon: <Linkedin size={20} />, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="footer-container">
      {/* Background Effects */}
      <div className="footer-bg-effect"></div>

      <div className="footer-content">
        <div className="footer-grid">
          {/* Company Info */}
          <div className="footer-company-info">
            <motion.div
              className="footer-logo"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="logo-container">
                <Shield
                  className="text-primary-color neon-glow"
                  style={{ width: "2.5rem", height: "2.5rem" }}
                />
                <div className="logo-glow"></div>
              </div>
              <span className="company-name">CyberIntelix</span>
            </motion.div>

            <motion.p
              className="company-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Protecting your digital world with cutting-edge cybersecurity
              solutions. We provide comprehensive security services to safeguard
              your business from evolving cyber threats.
            </motion.p>

            <motion.div
              className="contact-info"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="contact-item">
                <Mail size={16} className="text-primary-color" />
                <span>contact@CyberIntelix.com</span>
              </div>
              <div className="contact-item">
                <Phone size={16} className="text-primary-color" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} className="text-primary-color" />
                <span>123 Cyber Street, Tech City, TC 12345</span>
              </div>
            </motion.div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              className="footer-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * (index + 3) }}
            >
              <h3 className="footer-section-title">{section.title}</h3>
              <ul className="footer-links">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="footer-copyright">
            © {currentYear} CyberIntelix. All rights reserved. | Securing the
            digital future.
          </p>

          <div className="social-links">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="social-link"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
