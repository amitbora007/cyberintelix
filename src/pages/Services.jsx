import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ResponsiveParallax from "../components/ResponsiveParallax";
import {
  Shield,
  Lock,
  Eye,
  Users,
  Search,
  Zap,
  FileText,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Clock,
  DollarSign,
  Target,
  Phone,
} from "lucide-react";

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: "penetration-testing",
      icon: <Shield className="w-16 h-16" />,
      title: "Penetration Testing",
      subtitle: "Comprehensive Security Assessments",
      description:
        "Simulate real-world attacks to identify vulnerabilities before malicious hackers do. Our certified ethical hackers use the same tools and techniques as cybercriminals to test your defenses.",
      features: [
        "External Network Penetration Testing",
        "Internal Network Security Assessment",
        "Web Application Security Testing",
        "Mobile Application Security Testing",
        "Wireless Network Security Testing",
        "Social Engineering Assessments",
        "Physical Security Testing",
        "Red Team Exercises",
      ],
      process: [
        {
          step: "Planning & Reconnaissance",
          description:
            "Gathering information about your systems and infrastructure",
        },
        {
          step: "Vulnerability Assessment",
          description:
            "Identifying potential security weaknesses and entry points",
        },
        {
          step: "Exploitation",
          description:
            "Attempting to exploit discovered vulnerabilities safely",
        },
        {
          step: "Post-Exploitation",
          description: "Determining the extent of access and potential damage",
        },
        {
          step: "Reporting",
          description:
            "Comprehensive report with findings and remediation recommendations",
        },
      ],
      pricing: "Starting from $5,000",
      duration: "2-4 weeks",
    },
    {
      id: "security-audits",
      icon: <Search className="w-16 h-16" />,
      title: "Security Audits",
      subtitle: "In-Depth Security Analysis",
      description:
        "Comprehensive evaluation of your security posture, policies, and compliance with industry standards and regulatory requirements.",
      features: [
        "Security Policy Review",
        "Compliance Assessment (SOX, PCI-DSS, HIPAA)",
        "Risk Assessment & Analysis",
        "Security Architecture Review",
        "Access Control Evaluation",
        "Data Protection Audit",
        "Incident Response Plan Review",
        "Security Awareness Assessment",
      ],
      process: [
        {
          step: "Initial Assessment",
          description:
            "Understanding your current security landscape and requirements",
        },
        {
          step: "Documentation Review",
          description:
            "Analyzing existing policies, procedures, and security controls",
        },
        {
          step: "Technical Evaluation",
          description:
            "Assessing technical security implementations and configurations",
        },
        {
          step: "Gap Analysis",
          description:
            "Identifying gaps between current state and desired security posture",
        },
        {
          step: "Recommendations",
          description: "Providing actionable recommendations for improvement",
        },
      ],
      pricing: "Starting from $8,000",
      duration: "3-6 weeks",
    },
    {
      id: "incident-response",
      icon: <Zap className="w-16 h-16" />,
      title: "Incident Response",
      subtitle: "24/7 Emergency Response",
      description:
        "Rapid response to security incidents with immediate containment, investigation, and recovery services to minimize damage and restore operations.",
      features: [
        "24/7 Emergency Response Hotline",
        "Immediate Threat Containment",
        "Digital Forensics Investigation",
        "Malware Analysis",
        "Data Breach Assessment",
        "Evidence Collection & Preservation",
        "Regulatory Compliance Support",
        "Recovery & Restoration Planning",
      ],
      process: [
        {
          step: "Immediate Response",
          description:
            "First responders on-site within 4 hours of incident report",
        },
        {
          step: "Containment",
          description: "Isolating affected systems to prevent further damage",
        },
        {
          step: "Investigation",
          description:
            "Forensic analysis to determine scope and impact of the incident",
        },
        {
          step: "Eradication",
          description: "Removing threats and securing compromised systems",
        },
        {
          step: "Recovery",
          description:
            "Restoring operations and implementing additional safeguards",
        },
      ],
      pricing: "Contact for pricing",
      duration: "Immediate response",
    },
    {
      id: "security-training",
      icon: <Users className="w-16 h-16" />,
      title: "Security Training",
      subtitle: "Cybersecurity Education Programs",
      description:
        "Comprehensive training programs to educate your team about cybersecurity best practices, threat awareness, and incident response procedures.",
      features: [
        "Security Awareness Training",
        "Phishing Simulation Campaigns",
        "Role-Based Security Training",
        "Incident Response Training",
        "Security Certification Preparation",
        "Executive Security Briefings",
        "Secure Development Training",
        "Ongoing Security Education",
      ],
      process: [
        {
          step: "Assessment",
          description:
            "Evaluating current security knowledge and training needs",
        },
        {
          step: "Curriculum Design",
          description:
            "Creating customized training programs for your organization",
        },
        {
          step: "Training Delivery",
          description:
            "Interactive workshops, online modules, and simulation exercises",
        },
        {
          step: "Testing & Validation",
          description:
            "Assessing knowledge retention and practical application",
        },
        {
          step: "Continuous Improvement",
          description: "Ongoing training updates and reinforcement programs",
        },
      ],
      pricing: "Starting from $2,500",
      duration: "1-2 weeks",
    },
  ];

  const additionalServices = [
    {
      icon: <Lock />,
      title: "Vulnerability Management",
      description:
        "Continuous monitoring and management of security vulnerabilities across your infrastructure.",
    },
    {
      icon: <Eye />,
      title: "Security Monitoring",
      description:
        "24/7 security operations center (SOC) services with real-time threat detection and response.",
    },
    {
      icon: <FileText />,
      title: "Compliance Consulting",
      description:
        "Expert guidance on regulatory compliance including GDPR, HIPAA, PCI-DSS, and SOX.",
    },
    {
      icon: <AlertTriangle />,
      title: "Threat Intelligence",
      description:
        "Advanced threat intelligence services to stay ahead of emerging cyber threats and attack vectors.",
    },
  ];

  return (
    <div className="services-page">
      {/* Hero Section */}
      <ResponsiveParallax
        bgImage="/cyberintelix_services.png"
        strength={300}
        className="min-h-screen flex items-center justify-center relative"
        mobileClassName="mobile-services-bg min-h-screen flex items-center justify-center"
      >
        <div className="relative z-10 responsive-text-center responsive-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="responsive-hero-title font-bold mb-6 services-title">
              Our Services
            </h1>
            <p className="responsive-text enhanced-secondary-text leading-relaxed">
              Comprehensive cybersecurity solutions tailored to protect your
              organization from evolving threats
            </p>
          </motion.div>
        </div>
      </ResponsiveParallax>

      {/* Main Services Section */}
      <section className="section-padding bg-gradient-to-b from-darker-bg to-dark-bg">
        <div className="responsive-container">
          {/* Service Navigation */}
          <div
            className="responsive-flex-wrap justify-center mb-16"
            style={{ gap: "1.5rem" }}
          >
            {services.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveService(index)}
                className={`responsive-button flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeService === index
                    ? "bg-primary-color text-white"
                    : "bg-card-bg text-text-secondary hover:text-white hover:bg-primary-color hover:bg-opacity-80 border border-primary-color border-opacity-20"
                }`}
              >
                {React.cloneElement(service.icon, { className: "w-5 h-5" })}
                <span className="responsive-button-text">{service.title}</span>
              </button>
            ))}
          </div>

          {/* Active Service Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.6 }}
              className="service-details-grid"
            >
              {/* Service Info */}
              <div>
                <div className="responsive-flex items-center space-x-4 mb-6">
                  <div className="text-primary-color neon-glow">
                    {services[activeService].icon}
                  </div>
                  <div>
                    <h2 className="responsive-h2 font-bold enhanced-primary-text">
                      {services[activeService].title}
                    </h2>
                    <p className="responsive-text-lg text-primary-color">
                      {services[activeService].subtitle}
                    </p>
                  </div>
                </div>

                <p className="responsive-text enhanced-secondary-text mb-8 leading-relaxed">
                  {services[activeService].description}
                </p>

                <div className="service-info-cards mb-8">
                  <div className="service-info-card card bg-card-bg border border-primary-color border-opacity-20 rounded-lg">
                    <Clock className="w-8 h-8 text-primary-color mb-2" />
                    <h4 className="enhanced-primary-text font-semibold mb-1">
                      Duration
                    </h4>
                    <p className="enhanced-secondary-text text-sm">
                      {services[activeService].duration}
                    </p>
                  </div>
                  <div className="service-info-card card bg-card-bg border border-primary-color border-opacity-20 rounded-lg">
                    <DollarSign className="w-8 h-8 text-primary-color mb-2" />
                    <h4 className="enhanced-primary-text font-semibold mb-1">
                      Pricing
                    </h4>
                    <p className="enhanced-secondary-text text-sm">
                      {services[activeService].pricing}
                    </p>
                  </div>
                  <div className="service-info-card card bg-card-bg border border-primary-color border-opacity-20 rounded-lg">
                    <Target className="w-8 h-8 text-primary-color mb-2" />
                    <h4 className="enhanced-primary-text font-semibold mb-1">
                      Approach
                    </h4>
                    <p className="enhanced-secondary-text text-sm">
                      Comprehensive
                    </p>
                  </div>
                </div>

                <h3 className="responsive-h3 font-bold enhanced-primary-text mb-4">
                  Key Features
                </h3>
                <ul className="service-features-list">
                  {services[activeService].features.map((feature, index) => (
                    <li key={index} className="service-feature-item">
                      <CheckCircle className="service-feature-icon w-5 h-5 text-accent-color" /> &nbsp;
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process Timeline */}
              <div>
                <h3 className="text-2xl font-bold text-text-primary mb-8">
                  Our Process
                </h3>
                <div className="process-timeline">
                  {services[activeService].process.map((step, index) => (
                    <div key={index} className="process-step group">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-color bg-opacity-20 border-2 border-primary-color flex items-center justify-center group-hover:bg-opacity-40 transition-all duration-300">
                        <span className="text-primary-color font-bold text-sm neon-glow">
                          {index + 1}
                        </span>
                      </div>
                      <div className="process-step-card card bg-card-bg border border-primary-color border-opacity-20 rounded-lg group-hover:border-primary-color group-hover:border-opacity-60 transition-all duration-300">
                        <h4 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary-color transition-colors">
                          {step.step}
                        </h4>
                        <p className="text-text-secondary text-sm leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-gradient-to-r from-dark-bg to-darker-bg">
        <div className="responsive-container">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="responsive-h2 font-bold mb-6 enhanced-primary-text">
              Additional{" "}
              <span className="text-primary-color neon-glow">Services</span>
            </h2>
            <p className="responsive-text-lg enhanced-secondary-text responsive-mx-auto">
              Extend your security capabilities with our comprehensive suite of
              specialized cybersecurity services.
            </p>
          </motion.div>

          <div className="responsive-grid responsive-grid-4 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                className="responsive-card responsive-text-center group hover:bg-primary-color hover:bg-opacity-5 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="text-primary-color neon-glow group-hover:text-secondary-color transition-colors duration-300 mb-6 flex justify-center">
                  {React.cloneElement(service.icon, { className: "w-12 h-12" })}
                </div>
                <h3 className="responsive-h3 font-bold enhanced-primary-text mb-4 group-hover:text-primary-color transition-colors">
                  {service.title}
                </h3>
                <p className="enhanced-secondary-text text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <div className="py-24 relative bg-gradient-to-br from-darker-bg via-dark-bg to-darker-bg">
        <div className="absolute inset-0 bg-primary-color bg-opacity-5"></div>
        <div className="relative z-10 responsive-container">
          <motion.div
            className="responsive-text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="responsive-h2 font-bold mb-6 enhanced-primary-text">
              Why Choose{" "}
              <span className="text-primary-color neon-glow">CyberIntelix</span>
              ?
            </h2>
            <p className="responsive-text-lg enhanced-secondary-text responsive-mx-auto">
              Our proven methodology and expert team ensure that your
              organization receives the highest quality cybersecurity services.
            </p>
          </motion.div>

          <div className="responsive-grid responsive-grid-3 gap-8">
            <motion.div
              className="responsive-card responsive-text-center group"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="text-primary-color neon-glow mb-6 flex justify-center">
                <Shield className="w-16 h-16" />
              </div>
              <h3 className="responsive-h3 font-bold enhanced-primary-text mb-4">
                Expert Team
              </h3>
              <p className="enhanced-secondary-text leading-relaxed">
                Our certified security professionals have decades of combined
                experience in cybersecurity, government intelligence, and
                enterprise security.
              </p>
            </motion.div>

            <motion.div
              className="responsive-card responsive-text-center group"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="text-primary-color neon-glow mb-6 flex justify-center">
                <Target className="w-16 h-16" />
              </div>
              <h3 className="responsive-h3 font-bold enhanced-primary-text mb-4">
                Proven Methodology
              </h3>
              <p className="enhanced-secondary-text leading-relaxed">
                We follow industry-standard frameworks and best practices,
                customized to meet your specific security requirements and
                business objectives.
              </p>
            </motion.div>

            <motion.div
              className="responsive-card responsive-text-center group"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="text-primary-color neon-glow mb-6 flex justify-center">
                <Zap className="w-16 h-16" />
              </div>
              <h3 className="responsive-h3 font-bold enhanced-primary-text mb-4">
                Rapid Response
              </h3>
              <p className="enhanced-secondary-text leading-relaxed">
                24/7 availability and rapid response times ensure that security
                incidents are contained and resolved quickly to minimize
                business impact.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-color to-secondary-color relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>
        <div className="relative z-10 responsive-container responsive-text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="responsive-h2 font-bold mb-6 enhanced-primary-text">
              Ready to Secure Your Business?
            </h2>
            <p className="responsive-text-lg enhanced-secondary-text mb-10">
              Contact us today to discuss your cybersecurity needs and get a
              customized security solution that protects your organization from
              evolving threats.
            </p>
            <div className="responsive-flex responsive-flex-col gap-6 justify-center items-center">
              <Link
                to="/contact"
                className="responsive-btn cyber-btn bg-text-primary text-dark-bg border-text-primary hover:bg-secondary-color duration-300 responsive-text-lg px-8 py-4"
              >
                Get a Security Assessment
                <ArrowRight className="ml-2 w-5 h-5 inline-block" />
              </Link>
              <a
                href="tel:+1-555-123-4567"
                className="responsive-btn cyber-btn bg-text-primary text-dark-bg border-text-primary hover:bg-secondary-color duration-300 responsive-text-lg px-8 py-4"
              >
                <Phone className="w-5 h-5" />
                (555) 123-4567
                <ArrowRight className="ml-2" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
