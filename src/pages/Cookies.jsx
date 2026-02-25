import React from "react";
import { Cookie } from "lucide-react";

const CookiePolicy = () => (
  <div className="container animate-bloom" style={{ padding: "8rem 1.5rem 4rem" }}>
    <header style={{ textAlign: "center", marginBottom: "4rem" }}>
      <Cookie size={60} color="var(--primary)" style={{ margin: "0 auto 1.5rem" }} />
      <h1 className="section-title">Cookie <span className="gradient-text">Policy</span></h1>
      <p style={{ color: "var(--text-muted)" }}>Last updated: February 2024</p>
    </header>

    <div className="glass-card" style={{ padding: "3rem", lineHeight: "1.8" }}>
      <h3>What are cookies?</h3>
      <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
        Cookies are small text files that are stored on your computer or mobile device when you visit 
        a website. They help the website remember your preferences and improve your browsing experience.
      </p>

      <h3>How we use cookies</h3>
      <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
        We use essential cookies for basic site functionality and analytical cookies (like Google Analytics) 
        to understand how visitors interact with our site.
      </p>

      <h3>Affiliate Tracking</h3>
      <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
        When you click on a referral link (e.g., Honeygain or Daraz), the merchant site may place 
        a cookie on your device to track that you came from ReferralHub. This ensures we receive fixed 
        commissions for the referral.
      </p>

      <h3>Managing Cookies</h3>
      <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
        You can choose to disable cookies through your individual browser options. However, this may 
        affect how you are able to interact with our site as well as other websites.
      </p>

      <p style={{ color: "var(--text-muted)", fontWeight: "bold" }}>
        By using our website, you consent to our use of cookies in accordance with this policy.
      </p>
    </div>
  </div>
);

export default CookiePolicy;
