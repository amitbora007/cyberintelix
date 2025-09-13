import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Shield, Lock, Eye } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { path: "/", label: "Home", icon: <Shield size={18} /> },
    { path: "/about", label: "About", icon: <Eye size={18} /> },
    { path: "/services", label: "Services", icon: <Lock size={18} /> },
    { path: "/contact", label: "Contact", icon: <Shield size={18} /> },
  ];

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: "0 20px",
          background: scrolled ? "rgba(0, 0, 0, 0.9)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          transition: "all 0.3s ease",
          borderBottom: scrolled ? "1px solid rgba(0, 255, 255, 0.2)" : "none",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: "70px",
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              color: "var(--primary-color)",
            }}
          >
            <Shield
              size={32}
              className="neon-glow"
              style={{ color: "var(--primary-color)" }}
            />
            <span
              style={{
                fontSize: "24px",
                fontWeight: "bold",
                color: "var(--primary-color)",
                textShadow: "0 0 10px var(--primary-color)",
              }}
            >
              CyberIntelix
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="desktop-nav">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 15px",
                  textDecoration: "none",
                  color:
                    location.pathname === item.path
                      ? "var(--primary-color)"
                      : "var(--text-secondary)",
                  borderBottom:
                    location.pathname === item.path
                      ? "2px solid var(--primary-color)"
                      : "none",
                  transition: "all 0.3s ease",
                  fontWeight: "500",
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = "var(--primary-color)";
                }}
                onMouseLeave={(e) => {
                  if (location.pathname !== item.path) {
                    e.target.style.color = "var(--text-secondary)";
                  }
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
            <button className="cyber-btn">Get Started</button>
          </div>

          {/* Mobile menu button */}
          <button onClick={toggleMenu} className="mobile-menu-btn">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${isOpen ? "show" : ""}`}>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "15px" }}
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "15px 20px",
                  textDecoration: "none",
                  color:
                    location.pathname === item.path
                      ? "var(--primary-color)"
                      : "var(--text-secondary)",
                  background:
                    location.pathname === item.path
                      ? "rgba(0, 255, 255, 0.1)"
                      : "transparent",
                  borderLeft:
                    location.pathname === item.path
                      ? "4px solid var(--primary-color)"
                      : "none",
                  borderRadius: "8px",
                  transition: "all 0.3s ease",
                  fontSize: "18px",
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
            <div style={{ paddingTop: "15px" }}>
              <button
                className="cyber-btn"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div style={{ height: "70px" }}></div>
    </>
  );
};

export default Navbar;
