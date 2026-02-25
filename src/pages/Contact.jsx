import React, { useState } from "react";
import { Mail, MessageSquare, Send, Globe } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container animate-bloom" style={{ padding: "8rem 1.5rem 4rem" }}>
      <header style={{ textAlign: "center", marginBottom: "4rem" }}>
        <h1 className="section-title">Get in <span className="gradient-text">Touch</span></h1>
        <p style={{ color: "var(--text-muted)" }}>
          Have questions about a referral or a product? We're here to help.
        </p>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem" }}>
        <div className="glass-card" style={{ padding: "2.5rem" }}>
          <h3 style={{ marginBottom: "2rem" }}>Send us a Message</h3>
          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem" }}>Full Name</label>
                <input 
                  type="text" 
                  required
                  style={{ width: "100%", padding: "0.75rem", background: "rgba(0,0,0,0.2)", border: "1px solid var(--glass-border)", borderRadius: "8px", color: "white" }}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem" }}>Email Address</label>
                <input 
                  type="email" 
                  required
                  style={{ width: "100%", padding: "0.75rem", background: "rgba(0,0,0,0.2)", border: "1px solid var(--glass-border)", borderRadius: "8px", color: "white" }}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem" }}>Message</label>
                <textarea 
                  rows="4"
                  required
                  style={{ width: "100%", padding: "0.75rem", background: "rgba(0,0,0,0.2)", border: "1px solid var(--glass-border)", borderRadius: "8px", color: "white" }}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="gradient-btn" style={{ justifyContent: "center" }}>
                Send Message <Send size={18} />
              </button>
            </form>
          ) : (
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <div style={{ background: "var(--primary)", width: "60px", height: "60px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                <Send size={30} color="white" />
              </div>
              <h4>Message Sent!</h4>
              <p style={{ color: "var(--text-muted)" }}>Thank you for reaching out. We'll get back to you soon.</p>
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div className="glass-card" style={{ padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{ padding: "0.75rem", background: "rgba(99, 102, 241, 0.1)", borderRadius: "12px" }}>
              <Mail color="var(--primary)" />
            </div>
            <div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: 0 }}>Email Us</p>
              <p style={{ fontWeight: "700", margin: 0 }}>support@referralhub.com</p>
            </div>
          </div>
          <div className="glass-card" style={{ padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{ padding: "0.75rem", background: "rgba(168, 85, 247, 0.1)", borderRadius: "12px" }}>
              <MessageSquare color="var(--secondary)" />
            </div>
            <div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: 0 }}>Live Chat</p>
              <p style={{ fontWeight: "700", margin: 0 }}>Available 9 AM - 5 PM</p>
            </div>
          </div>
          <div className="glass-card" style={{ padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{ padding: "0.75rem", background: "rgba(244, 63, 94, 0.1)", borderRadius: "12px" }}>
              <Globe color="var(--accent)" />
            </div>
            <div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: 0 }}>Location</p>
              <p style={{ fontWeight: "700", margin: 0 }}>Global / Remote Operations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
