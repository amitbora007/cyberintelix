import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Users,
  Award,
  Target,
  Eye,
  Lock,
  Zap,
  Globe,
  CheckCircle,
} from "lucide-react";
import ResponsiveParallax from "../components/ResponsiveParallax";

const About = () => {
  const teamMembers = [
    {
      name: "Alex Chen",
      role: "Chief Security Officer",
      image: "/api/placeholder/300/300",
      bio: "Former NSA security analyst with 15+ years in cybersecurity",
      specialties: [
        "Threat Intelligence",
        "Incident Response",
        "Security Architecture",
      ],
    },
    {
      name: "Sarah Rodriguez",
      role: "Lead Penetration Tester",
      image: "/api/placeholder/300/300",
      bio: "Ethical hacker with expertise in advanced persistent threats",
      specialties: [
        "Penetration Testing",
        "Vulnerability Assessment",
        "Social Engineering",
      ],
    },
    {
      name: "Marcus Thompson",
      role: "Security Consultant",
      image: "/api/placeholder/300/300",
      bio: "Compliance expert specializing in regulatory frameworks",
      specialties: [
        "Compliance Auditing",
        "Risk Management",
        "Policy Development",
      ],
    },
    {
      name: "Dr. Emily Watson",
      role: "Research Director",
      image: "/api/placeholder/300/300",
      bio: "PhD in Computer Science, specializing in AI-driven security",
      specialties: ["AI Security", "Machine Learning", "Threat Prediction"],
    },
  ];

  const values = [
    {
      icon: <Shield className="w-16 h-16" />,
      title: "Security First",
      description:
        "Every decision we make is guided by security best practices and the protection of our clients' digital assets.",
    },
    {
      icon: <Users className="w-16 h-16" />,
      title: "Client Partnership",
      description:
        "We believe in building long-term relationships based on trust, transparency, and mutual success.",
    },
    {
      icon: <Award className="w-16 h-16" />,
      title: "Excellence",
      description:
        "We maintain the highest standards in everything we do, from assessments to incident response.",
    },
    {
      icon: <Zap className="w-16 h-16" />,
      title: "Innovation",
      description:
        "We stay ahead of emerging threats by continuously innovating and evolving our security methodologies.",
    },
  ];

  const milestones = [
    {
      year: "2018",
      title: "Company Founded",
      description:
        "Started with a vision to democratize enterprise-level cybersecurity",
    },
    {
      year: "2019",
      title: "First 100 Clients",
      description:
        "Reached our first major milestone serving diverse industries",
    },
    {
      year: "2020",
      title: "Advanced Threat Detection",
      description: "Launched AI-powered threat detection platform",
    },
    {
      year: "2021",
      title: "Global Expansion",
      description: "Extended services to international markets",
    },
    {
      year: "2022",
      title: "Industry Recognition",
      description: 'Named "Cybersecurity Company of the Year"',
    },
    {
      year: "2023",
      title: "Quantum Security Research",
      description: "Pioneered quantum-resistant security solutions",
    },
  ];

  const certifications = [
    "CISSP - Certified Information Systems Security Professional",
    "CEH - Certified Ethical Hacker",
    "CISM - Certified Information Security Manager",
    "OSCP - Offensive Security Certified Professional",
    "GCIH - GIAC Certified Incident Handler",
    "ISO 27001 Lead Auditor",
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <ResponsiveParallax
        bgImage="/cyberintelix_about.png"
        strength={300}
        className="min-h-screen flex items-center justify-center relative"
        mobileClassName="mobile-about-bg min-h-screen flex items-center justify-center"
      >
        <div className="relative z-10 responsive-text-center responsive-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="responsive-hero-title font-bold mb-6 about-title">
              About Us
            </h1>
            <p className="responsive-text enhanced-secondary-text leading-relaxed">
              Pioneering the future of cybersecurity with innovative solutions
              and expert knowledge
            </p>
          </motion.div>
        </div>
      </ResponsiveParallax>

      {/* Mission Section */}
      <section className="section-padding bg-gradient-to-b from-darker-bg to-dark-bg">
        <div className="responsive-container">
          <div className="mission-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="responsive-title font-bold mb-8 enhanced-text">
                Our{" "}
                <span className="text-primary-color neon-glow">Mission</span>
              </h2>
              <p className="responsive-text enhanced-secondary-text mb-6 leading-relaxed">
                At CyberIntelix, we're dedicated to creating a safer digital
                world for businesses of all sizes. Our mission is to provide
                cutting-edge cybersecurity solutions that are both comprehensive
                and accessible, ensuring that every organization can defend
                against the evolving landscape of cyber threats.
              </p>
              <p className="responsive-text enhanced-secondary-text mb-8 leading-relaxed">
                We believe that cybersecurity should not be a luxury reserved
                for large enterprises. Through innovative technology and expert
                guidance, we democratize enterprise-level security, making it
                available to organizations across all industries and sizes.
              </p>
              <div className="flex items-center space-x-4">
                <Target className="w-8 h-8 text-primary-color" />
                <span className="text-xl font-semibold text-text-primary">
                  Protecting 500+ Organizations Worldwide
                </span>
              </div>
            </motion.div>

            <motion.div
              className="mission-cards"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mission-card card text-center p-6 bg-card-bg border border-primary-color border-opacity-20 rounded-lg hover:border-opacity-60 transition-all duration-300">
                <Globe className="w-12 h-12 text-primary-color neon-glow mx-auto mb-4" />
                <h3 className="text-xl font-bold enhanced-text mb-2">
                  Global Reach
                </h3>
                <p className="enhanced-secondary-text text-sm">
                  Protecting clients across 25+ countries
                </p>
              </div>
              <div className="mission-card card text-center p-6 bg-card-bg border border-primary-color border-opacity-20 rounded-lg hover:border-opacity-60 transition-all duration-300">
                <Eye className="w-12 h-12 text-primary-color neon-glow mx-auto mb-4" />
                <h3 className="text-xl font-bold enhanced-text mb-2">
                  24/7 Monitoring
                </h3>
                <p className="enhanced-secondary-text text-sm">
                  Round-the-clock threat detection
                </p>
              </div>
              <div className="mission-card card text-center p-6 bg-card-bg border border-primary-color border-opacity-20 rounded-lg hover:border-opacity-60 transition-all duration-300">
                <Lock className="w-12 h-12 text-primary-color neon-glow mx-auto mb-4" />
                <h3 className="text-xl font-bold enhanced-text mb-2">
                  Zero Breaches
                </h3>
                <p className="enhanced-secondary-text text-sm">
                  Perfect security record for our clients
                </p>
              </div>
              <div className="mission-card card text-center p-6 bg-card-bg border border-primary-color border-opacity-20 rounded-lg hover:border-opacity-60 transition-all duration-300">
                <Zap className="w-12 h-12 text-primary-color neon-glow mx-auto mb-4" />
                <h3 className="text-xl font-bold enhanced-text mb-2">
                  Rapid Response
                </h3>
                <p className="enhanced-secondary-text text-sm">
                  Average 15-minute incident response time
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-r from-dark-bg to-darker-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-text-primary">
              Our <span className="text-primary-color neon-glow">Values</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              These core principles guide every aspect of our work and define
              who we are as a company.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="card text-center group hover:bg-primary-color hover:bg-opacity-5 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="text-primary-color neon-glow group-hover:text-secondary-color transition-colors duration-300 mb-6 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-4 group-hover:text-primary-color transition-colors">
                  {value.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section
        className="py-24 bg-gradient-to-b from-darker-bg to-dark-bg"
        id="team"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-text-primary">
              Meet Our{" "}
              <span className="text-primary-color neon-glow">Expert Team</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Our team combines decades of experience in cybersecurity,
              government intelligence, and enterprise security to protect your
              organization.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                className="card text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="relative mb-6">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary-color to-secondary-color p-1">
                    <div className="w-full h-full rounded-full bg-card-bg flex items-center justify-center">
                      <Users className="w-16 h-16 text-primary-color" />
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-color font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                  {member.bio}
                </p>
                <div className="space-y-2">
                  {member.specialties.map((specialty, specIndex) => (
                    <div
                      key={specIndex}
                      className="flex items-center space-x-2 text-xs"
                    >
                      <CheckCircle className="w-3 h-3 text-accent-color" />
                      <span className="text-text-secondary">{specialty}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <div className="py-24 relative bg-gradient-to-br from-darker-bg via-dark-bg to-darker-bg">
        <div className="absolute inset-0 bg-primary-color bg-opacity-5"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-text-primary">
              Our <span className="text-primary-color neon-glow">Journey</span>
            </h2>
            <p className="text-xl text-text-secondary">
              From startup to industry leader - here's how we've grown to become
              a trusted cybersecurity partner.
            </p>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                className="flex items-start space-x-6 group"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex-shrink-0 w-20 h-20 rounded-full bg-primary-color bg-opacity-20 border-2 border-primary-color flex items-center justify-center group-hover:bg-opacity-40 transition-all duration-300">
                  <span className="text-primary-color font-bold text-lg neon-glow">
                    {milestone.year}
                  </span>
                </div>
                <div className="card flex-1 group-hover:border-primary-color group-hover:border-opacity-60 transition-all duration-300">
                  <h3 className="text-2xl font-bold text-text-primary mb-3 group-hover:text-primary-color transition-colors">
                    {milestone.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications Section */}
      <section className="py-24 bg-gradient-to-r from-dark-bg to-darker-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-text-primary">
              <span className="text-primary-color neon-glow">
                Certifications
              </span>{" "}
              & Expertise
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Our team holds the industry's most respected cybersecurity
              certifications and continuously updates their skills to stay ahead
              of emerging threats.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                className="card flex items-center space-x-4 hover:bg-primary-color hover:bg-opacity-5 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <Award className="w-8 h-8 text-primary-color neon-glow flex-shrink-0" />
                <span className="text-text-primary font-medium">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
