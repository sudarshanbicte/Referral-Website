import React from "react";
import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

const Footer = () => (
  <footer
    style={{
      padding: "4rem 1.5rem",
      background: "rgba(15, 23, 42, 0.9)",
      marginTop: "6rem",
      borderTop: "1px solid var(--glass-border)",
    }}
  >
    <div
      className="container"
      style={{
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "2rem",
      }}
    >
      <div style={{ maxWidth: "300px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "1rem",
          }}
        >
          <Zap size={24} style={{ color: "var(--primary)" }} />
          <span style={{ fontSize: "1.25rem", fontWeight: "700" }}>
            ReferralHub
          </span>
        </div>
        <p style={{ color: "var(--text-muted)" }}>
          Your ultimate source for high-paying referrals and handpicked tech
          deals. Make passive income the smart way.
        </p>
      </div>

      <div style={{ display: "flex", gap: "4rem" }}>
        <div>
          <h4 style={{ marginBottom: "1rem" }}>Navigation</h4>
          <ul
            style={{
              listStyle: "none",
              color: "var(--text-muted)",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              padding: 0
            }}
          >
            <li><Link to="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link></li>
            <li><Link to="/about" style={{ color: "inherit", textDecoration: "none" }}>About Us</Link></li>
            <li><Link to="/contact" style={{ color: "inherit", textDecoration: "none" }}>Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: "1rem" }}>Legal</h4>
          <ul
            style={{
              listStyle: "none",
              color: "var(--text-muted)",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              padding: 0
            }}
          >
            <li><Link to="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy Policy</Link></li>
            <li><Link to="/cookies" style={{ color: "inherit", textDecoration: "none" }}>Cookie Policy</Link></li>
          </ul>
        </div>
      </div>
    </div>
    <div
      className="container"
      style={{
        marginTop: "3rem",
        paddingTop: "2rem",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        textAlign: "center",
        color: "var(--text-muted)",
        fontSize: "0.875rem",
      }}
    >
      © 2024 ReferralHub. All rights reserved. Designed for excellence.
    </div>
  </footer>
);

export default Footer;
