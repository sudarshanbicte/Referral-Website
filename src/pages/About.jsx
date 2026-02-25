import React from "react";
import { motion } from "framer-motion";
import { Users, Target, Rocket } from "lucide-react";

const About = () => {
  return (
    <div className="container animate-bloom" style={{ padding: "8rem 1.5rem 4rem" }}>
      <header style={{ textAlign: "center", marginBottom: "4rem" }}>
        <h1 className="section-title">About <span className="gradient-text">ReferralHub</span></h1>
        <p style={{ color: "var(--text-muted)", maxWidth: "800px", margin: "0 auto" }}>
          We bridge the gap between premium products and smart earners. Our mission is to provide 
          the community with verified, high-paying referral opportunities and handpicked tech deals.
        </p>
      </header>

      <div className="grid-responsive" style={{ marginTop: "4rem" }}>
        <div className="glass-card" style={{ padding: "2rem" }}>
          <Users size={40} color="var(--primary)" style={{ marginBottom: "1.5rem" }} />
          <h3>Our Community</h3>
          <p style={{ color: "var(--text-muted)" }}>
            Join over 10,000+ smart earners who use our platform to discover passive income opportunities 
            like Honeygain and exclusive Daraz affiliate deals.
          </p>
        </div>
        <div className="glass-card" style={{ padding: "2rem" }}>
          <Target size={40} color="var(--secondary)" style={{ marginBottom: "1.5rem" }} />
          <h3>Our Mission</h3>
          <p style={{ color: "var(--text-muted)" }}>
            To become the #1 trusted source for affiliate products and referral links in the region, 
            ensuring every deal we post is 100% verified and secure.
          </p>
        </div>
        <div className="glass-card" style={{ padding: "2rem" }}>
          <Rocket size={40} color="var(--accent)" style={{ marginBottom: "1.5rem" }} />
          <h3>Our Vision</h3>
          <p style={{ color: "var(--text-muted)" }}>
            Expanding into a full-scale ecosystem where users can track their earnings and get direct 
            support for all featured referral platforms.
          </p>
        </div>
      </div>

      <section className="glass-card" style={{ marginTop: "4rem", padding: "3rem", textAlign: "center" }}>
        <h2 style={{ marginBottom: "1.5rem" }}>Why Choose Us?</h2>
        <p style={{ color: "var(--text-muted)", maxWidth: "700px", margin: "0 auto 2rem" }}>
          Unlike generic coupon sites, we manually test every link and product. We only promote 
          services that we personally use and trust.
        </p>
      </section>
    </div>
  );
};

export default About;
