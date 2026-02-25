import React, { useState, useEffect } from "react";
import { 
  ShoppingBag, 
  CreditCard, 
  Gift, 
  ArrowRight, 
  ExternalLink, 
  Copy, 
  Check, 
  Menu, 
  X, 
  Zap, 
  TrendingUp, 
  ShieldCheck, 
  Package,
  Users,
  Target,
  Rocket,
  Mail,
  MessageSquare,
  Send,
  Globe,
  ShieldAlert,
  Cookie as CookieIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- Components ---

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav className="glass-card" style={{ position: "fixed", top: "1rem", left: "1rem", right: "1rem", zIndex: 1000, margin: "0 auto", maxWidth: "1100px", borderRadius: "16px", padding: "0.5rem 1.5rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div onClick={() => setCurrentPage("home")} style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}>
          <Zap size={24} style={{ color: "var(--primary)" }} />
          <span style={{ fontSize: "1.25rem", fontWeight: "700" }}>Referral<span className="gradient-text">Hub</span></span>
        </div>
        <div style={{ display: "flex", gap: "2rem" }}>
          {navLinks.map((link) => (
            <button key={link.id} onClick={() => setCurrentPage(link.id)} style={{ background: "none", border: "none", color: currentPage === link.id ? "var(--primary)" : "var(--text-muted)", cursor: "pointer", fontWeight: "600" }}>
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Footer = ({ setCurrentPage }) => (
  <footer style={{ padding: "4rem 1.5rem", background: "rgba(15, 23, 42, 0.9)", marginTop: "6rem", borderTop: "1px solid var(--glass-border)" }}>
    <div className="container" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "2rem" }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
          <Zap size={24} style={{ color: "var(--primary)" }} />
          <span style={{ fontSize: "1.25rem", fontWeight: "700" }}>ReferralHub</span>
        </div>
        <p style={{ color: "var(--text-muted)", maxWidth: "300px" }}>Ultimate source for high-paying referrals and tech deals.</p>
      </div>
      <div style={{ display: "flex", gap: "3rem" }}>
        <div>
          <h4>Links</h4>
          <ul style={{ listStyle: "none", padding: 0, color: "var(--text-muted)" }}>
            <li onClick={() => setCurrentPage("home")} style={{ cursor: "pointer" }}>Home</li>
            <li onClick={() => setCurrentPage("about")} style={{ cursor: "pointer" }}>About Us</li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul style={{ listStyle: "none", padding: 0, color: "var(--text-muted)" }}>
            <li onClick={() => setCurrentPage("privacy")} style={{ cursor: "pointer" }}>Privacy</li>
            <li onClick={() => setCurrentPage("cookies")} style={{ cursor: "pointer" }}>Cookies</li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const Home = () => (
  <div className="animate-bloom">
    <section style={{ padding: "8rem 1.5rem 4rem", textAlign: "center" }}>
      <h1 className="section-title">Maximize Your <span className="gradient-text">Earnings</span></h1>
      <p style={{ color: "var(--text-muted)", maxWidth: "600px", margin: "0 auto 2rem" }}>Discover premium products and referrals that pay.</p>
      <button className="gradient-btn" style={{ margin: "0 auto" }}>Explore Deals <ArrowRight size={18} /></button>
    </section>
    
    <section className="container" style={{ margin: "4rem auto" }}>
      <div className="glass-card" style={{ padding: "2rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
        <div>
          <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Honeygain Referral</h3>
          <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>Passive income by sharing internet. Get $5 bonus!</p>
          <div style={{ background: "rgba(0,0,0,0.3)", padding: "1rem", borderRadius: "12px", border: "1px dashed var(--glass-border)", display: "flex", justifyContent: "space-between" }}>
            <code style={{ color: "var(--primary)", fontWeight: "bold" }}>SMART_EARN_2024</code>
            <Copy size={20} style={{ cursor: "pointer" }} />
          </div>
        </div>
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400" style={{ borderRadius: "16px", width: "100%" }} />
      </div>
    </section>
  </div>
);

const About = () => (
  <div className="container animate-bloom" style={{ padding: "8rem 1.5rem" }}>
    <h1 className="section-title">About <span className="gradient-text">Us</span></h1>
    <div className="grid-responsive">
      <div className="glass-card" style={{ padding: "2rem" }}>
        <Users size={30} color="var(--primary)" />
        <h3>Community</h3>
        <p style={{ color: "var(--text-muted)" }}>Helping users find the best deals since 2024.</p>
      </div>
    </div>
  </div>
);

const Contact = () => (
  <div className="container animate-bloom" style={{ padding: "8rem 1.5rem" }}>
    <h1 className="section-title">Contact <span className="gradient-text">Us</span></h1>
    <div className="glass-card" style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <p style={{ color: "var(--text-muted)" }}>Email: support@referralhub.com</p>
    </div>
  </div>
);

const Privacy = () => (
  <div className="container animate-bloom" style={{ padding: "8rem 1.5rem" }}>
    <h1 className="section-title">Privacy <span className="gradient-text">Policy</span></h1>
    <div className="glass-card" style={{ padding: "2rem" }}>
      <p style={{ color: "var(--text-muted)" }}>We value your privacy and protect your data.</p>
    </div>
  </div>
);

const Cookies = () => (
  <div className="container animate-bloom" style={{ padding: "8rem 1.5rem" }}>
    <h1 className="section-title">Cookie <span className="gradient-text">Policy</span></h1>
    <div className="glass-card" style={{ padding: "2rem" }}>
      <p style={{ color: "var(--text-muted)" }}>We use cookies to improve your experience.</p>
    </div>
  </div>
);

// --- Main App ---

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch(currentPage) {
      case "about": return <About />;
      case "contact": return <Contact />;
      case "privacy": return <Privacy />;
      case "cookies": return <Cookies />;
      default: return <Home />;
    }
  };

  return (
    <div className="app-container" style={{ minHeight: "100vh", background: "var(--background)", color: "white" }}>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main style={{ minHeight: "80vh" }}>
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}

export default App;
