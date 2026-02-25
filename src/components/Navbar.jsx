import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className="glass-card"
      style={{
        position: "fixed",
        top: "1rem",
        left: "1rem",
        right: "1rem",
        zIndex: 1000,
        margin: "0 auto",
        maxWidth: "1100px",
        borderRadius: "16px",
        padding: "0.5rem 1.5rem",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Zap
              size={24}
              className="primary"
              style={{ color: "var(--primary)" }}
            />
            <span
              style={{
                fontSize: "1.25rem",
                fontWeight: "700",
                letterSpacing: "-0.5px",
              }}
            >
              Referral<span className="gradient-text">Hub</span>
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="desktop-menu" style={{ display: "flex", gap: "2rem" }}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                textDecoration: "none",
                color: isActive(link.path) ? "var(--primary)" : "var(--text-muted)",
                fontWeight: isActive(link.path) ? "700" : "500",
                fontSize: "0.95rem",
                transition: "color 0.3s ease",
              }}
              onMouseOver={(e) => (e.target.style.color = "var(--primary)")}
              onMouseOut={(e) => (e.target.style.color = isActive(link.path) ? "var(--primary)" : "var(--text-muted)")}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mobile-toggle"
          style={{
            background: "none",
            border: "none",
            color: "white",
            cursor: "pointer",
            display: "none"
          }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                padding: "1rem 0",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  style={{
                    textDecoration: "none",
                    color: isActive(link.path) ? "var(--primary)" : "var(--text-muted)",
                    fontSize: "1.1rem"
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
