import React from "react";
import { ShieldAlert } from "lucide-react";

const PrivacyPolicy = () => (
  <div className="container animate-bloom" style={{ padding: "8rem 1.5rem 4rem" }}>
    <header style={{ textAlign: "center", marginBottom: "4rem" }}>
      <ShieldAlert size={60} color="var(--primary)" style={{ margin: "0 auto 1.5rem" }} />
      <h1 className="section-title">Privacy <span className="gradient-text">Policy</span></h1>
      <p style={{ color: "var(--text-muted)" }}>Last updated: February 2024</p>
    </header>

    <div className="glass-card" style={{ padding: "3rem", lineHeight: "1.8" }}>
      <h3>1. Information We Collect</h3>
      <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
        We only collect minimal information necessary to improve our service. This includes standard log data 
        and any information you provide via our contact form.
      </p>

      <h3>2. How We Use Information</h3>
      <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
        Your data is used strictly for communication purposes and to analyze traffic patterns on our website. 
        We never sell or share your personal data with third parties.
      </p>

      <h3>3. External Links</h3>
      <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
        Our website contains links to external sites (Daraz, Honeygain, etc.). We are not responsible for 
        the privacy practices or content of these third-party websites.
      </p>

      <h3>4. Security</h3>
      <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
        We implement industry-standard security measures to protect your information. However, no method of 
        transmission over the internet is 100% secure.
      </p>

      <h3>5. Contact Us</h3>
      <p style={{ color: "var(--text-muted)" }}>
        If you have any questions about this Privacy Policy, please contact us at support@referralhub.com.
      </p>
    </div>
  </div>
);

export default PrivacyPolicy;
