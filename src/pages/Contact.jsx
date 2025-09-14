import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import emailjs from '@emailjs/browser';
import ResponsiveParallax from "../components/ResponsiveParallax";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  Shield,
  MessageSquare,
  Calendar,
  Zap,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
    urgency: "normal",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // EmailJS Configuration
  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

  useEffect(() => {
    // Initialize EmailJS
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }, []);

  const services = [
    "Penetration Testing",
    "Security Audits",
    "Incident Response",
    "Security Training",
    "Vulnerability Management",
    "Compliance Consulting",
    "General Inquiry",
  ];

  const contactInfo = [
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Phone",
      details: ["+1 (555) 123-4567", "+1 (555) 123-4568 (Emergency)"],
      description: "24/7 Emergency Hotline Available",
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email",
      details: ["contact@CyberIntelix.com", "emergency@CyberIntelix.com"],
      description: "Response within 2 hours",
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Address",
      details: ["123 Cyber Street", "Tech City, TC 12345", "United States"],
      description: "Global offices available",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Business Hours",
      details: ["Mon-Fri: 8:00 AM - 6:00 PM", "Emergency: 24/7/365"],
      description: "All time zones supported",
    },
  ];

  const emergencyServices = [
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Emergency Response",
      description: "Immediate response for active security incidents",
      contact: "Call: +1 (555) 911-CYBER",
      responseTime: "< 15 minutes",
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Breach Notification",
      description: "Report suspected data breaches or security compromises",
      contact: "emergency@CyberIntelix.com",
      responseTime: "< 30 minutes",
    },
    {
      icon: <MessageSquare className="w-12 h-12" />,
      title: "Security Consultation",
      description: "Schedule a consultation with our security experts",
      contact: "Schedule online or call",
      responseTime: "Same day",
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Prepare template parameters for EmailJS
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        company: formData.company || 'Not specified',
        phone: formData.phone || 'Not provided',
        service: formData.service || 'General Inquiry',
        message: formData.message,
        urgency: formData.urgency,
        to_name: 'CyberInterlix Team',
        reply_to: formData.email,
      };

      // Send email using EmailJS
      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );

      if (result.status === 200) {
        setSubmitStatus("success");
        // Reset form on successful submission
        setFormData({
          name: "",
          email: "",
          company: "",
          phone: "",
          service: "",
          message: "",
          urgency: "normal",
        });

        // Clear success message after 5 seconds
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus("error");

      // Clear error message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <ResponsiveParallax
        bgImage="/cyberintelix_contact.png"
        strength={300}
        className="min-h-screen flex items-center justify-center relative"
        mobileClassName="mobile-contact-bg min-h-screen flex items-center justify-center"
      >
        <div className="relative z-10 responsive-text-center responsive-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="responsive-hero-title font-bold mb-6 contact-title">
              Contact Us
            </h1>
            <p className="responsive-text enhanced-secondary-text leading-relaxed">
              Get in touch with our cybersecurity experts for immediate
              assistance or consultation
            </p>
          </motion.div>
        </div>
      </ResponsiveParallax>

      {/* Emergency Services Section */}
      <section className="section-padding bg-gradient-to-r from-secondary-color to-primary-color relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-80"></div>
        <div className="relative z-10 responsive-container">
          <motion.div
            className="responsive-text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="responsive-h2 font-bold mb-4 enhanced-primary-text">
              🚨 Security Emergency? We're Here 24/7
            </h2>
            <p className="responsive-text enhanced-secondary-text">
              For active security incidents, data breaches, or urgent
              cybersecurity concerns
            </p>
          </motion.div>

          <div className="responsive-grid responsive-grid-3 gap-8">
            {emergencyServices.map((service, index) => (
              <motion.div
                key={service.title}
                className="card text-center bg-black bg-opacity-60 border-2 border-primary-color hover:border-secondary-color transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="text-primary-color neon-glow mb-4 flex justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-text-secondary mb-4 text-sm">
                  {service.description}
                </p>
                <p className="text-primary-color font-semibold mb-2">
                  {service.contact}
                </p>
                <div className="flex items-center justify-center space-x-2">
                  <Clock className="w-4 h-4 text-accent-color" />
                  <span className="text-accent-color text-sm font-medium">
                    Response: {service.responseTime}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="section-padding bg-gradient-to-b from-darker-bg to-dark-bg">
        <div className="responsive-container">
          <div className="contact-main-grid">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="contact-form-section"
            >
              <div className="responsive-card">
                <h2 className="responsive-h2 font-bold enhanced-primary-text mb-6">
                  Get a{" "}
                  <span className="text-primary-color neon-glow">
                    Free Consultation
                  </span>
                </h2>
                <p className="enhanced-secondary-text mb-8">
                  Fill out the form below and our cybersecurity experts will get
                  back to you within 2 hours.
                </p>

                {submitStatus === "success" && (
                  <motion.div
                    className="bg-accent-color bg-opacity-20 border border-accent-color rounded-lg p-4 mb-6"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-accent-color" />
                      <span className="text-accent-color font-semibold">
                        Thank you! We'll be in touch within 2 hours.
                      </span>
                    </div>
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 mb-6"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="w-5 h-5 text-red-400" />
                      <span className="text-red-400 font-semibold">
                        Failed to send message. Please try again or contact us directly.
                      </span>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="contact-form-grid">
                    <div className="contact-form-group">
                      <label className="contact-form-label">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="contact-form-input"
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div className="contact-form-group">
                      <label className="contact-form-label">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="contact-form-input"
                        placeholder="john@company.com"
                        required
                      />
                    </div>

                    <div className="contact-form-group">
                      <label className="contact-form-label">
                        Company/Organization
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="contact-form-input"
                        placeholder="Your Company"
                      />
                    </div>

                    <div className="contact-form-group">
                      <label className="contact-form-label">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="contact-form-input"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>

                    <div className="contact-form-group full-width">
                      <label className="contact-form-label">
                        Service Needed *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="contact-form-input"
                        required
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="contact-form-group full-width">
                      <label className="contact-form-label">
                        Urgency Level *
                      </label>
                      <select
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleInputChange}
                        className="contact-form-input"
                        required
                      >
                        <option value="low">Low - General inquiry</option>
                        <option value="normal">Normal - Within 24 hours</option>
                        <option value="high">High - Same day response</option>
                        <option value="urgent">
                          Urgent - Immediate attention
                        </option>
                      </select>
                    </div>

                    <div className="contact-form-group full-width">
                      <label className="contact-form-label">Message *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="6"
                        className="contact-form-input resize-none"
                        placeholder="Tell us about your cybersecurity needs or concerns..."
                        required
                      ></textarea>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`responsive-btn cyber-btn w-full justify-center responsive-text-lg py-4 ${
                      isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="loading-pulse">Sending...</div>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </div>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="contact-info-section"
            >
              <div>
                <h2 className="responsive-h2 font-bold enhanced-primary-text mb-6">
                  Get in{" "}
                  <span className="text-primary-color neon-glow">Touch</span>
                </h2>
                <p className="responsive-text enhanced-secondary-text mb-8 leading-relaxed">
                  Our cybersecurity experts are ready to help protect your
                  organization. Whether you need immediate incident response or
                  want to discuss long-term security strategies, we're here to
                  assist.
                </p>
              </div>

              <div className="contact-info-cards">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    className="contact-info-card flex items-start space-x-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -2 }}
                  >
                    <div className="text-primary-color neon-glow flex-shrink-0 mt-1">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="font-bold enhanced-primary-text">
                        {info.title}
                      </h3>
                      <div className="space-y-1">
                        {info.details.map((detail, detailIndex) => (
                          <p
                            key={detailIndex}
                            className="enhanced-secondary-text"
                          >
                            {detail}
                          </p>
                        ))}
                      </div>
                      <p className="description">{info.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Schedule Meeting */}
              <motion.div
                className="contact-info-card contact-schedule-card bg-gradient-to-br from-primary-color to-secondary-color bg-opacity-10 border-2 border-primary-color"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="flex items-start space-x-4">
                  <Calendar className="w-8 h-8 text-primary-color neon-glow flex-shrink-0" />
                  <div>
                    <h3 className="font-bold enhanced-primary-text mb-2">
                      Schedule a Meeting
                    </h3>
                    <p className="enhanced-secondary-text mb-4">
                      Book a free 30-minute consultation with our cybersecurity
                      experts to discuss your security needs and get
                      personalized recommendations.
                    </p>
                    <button className="responsive-btn cyber-btn">
                      Schedule Now
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section - Placeholder */}
      <section className="py-16 bg-gradient-to-r from-dark-bg to-darker-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="card bg-card-bg border-2 border-primary-color border-opacity-30 h-96 flex items-center justify-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center">
              <MapPin className="w-16 h-16 text-primary-color neon-glow mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-text-primary mb-2">
                Our Global Offices
              </h3>
              <p className="text-text-secondary">
                Interactive map showing our office locations worldwide would be
                displayed here.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
