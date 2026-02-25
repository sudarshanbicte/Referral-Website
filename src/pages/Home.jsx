import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  CreditCard,
  Gift,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  TrendingUp,
  ShieldCheck,
  Package,
} from "lucide-react";

const Hero = () => (
  <section
    style={{
      padding: "8rem 1.5rem 4rem",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: "-10%",
        left: "50%",
        width: "100%",
        height: "100%",
        background:
          "radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)",
        zIndex: -1,
        transform: "translateX(-50%)",
        opacity: 0.3,
      }}
    />

    <motion.h1
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="section-title"
    >
      Maximize Your <span className="gradient-text">Earnings</span> <br />
      with Best Referrals
    </motion.h1>

    <motion.p
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4 }}
      style={{
        color: "var(--text-muted)",
        maxWidth: "600px",
        margin: "0 auto 2rem",
        fontSize: "1.1rem",
      }}
    >
      Discover handpicked premium products and referral opportunities that
      actually pay. Join the smart earners community today.
    </motion.p>

    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.6 }}
      style={{ display: "flex", justifyContent: "center", gap: "1rem" }}
    >
      <button className="gradient-btn">
        Explore Deals <ArrowRight size={18} />
      </button>
    </motion.div>
  </section>
);

const ReferralSection = () => {
  const [copied, setCopied] = useState(false);
  const promoCode = "SMART_EARN_2024";

  const handleCopy = () => {
    navigator.clipboard.writeText(promoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="honeygain"
      className="container"
      style={{ margin: "4rem auto" }}
    >
      <div
        className="glass-card"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          padding: "2rem",
          gap: "2rem",
          alignItems: "center",
          background:
            "linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(99, 102, 241, 0.05) 100%)",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <div
              style={{
                background: "var(--primary)",
                padding: "0.5rem",
                borderRadius: "12px",
                display: "flex",
              }}
            >
              <TrendingUp size={24} color="white" />
            </div>
            <h3 style={{ fontSize: "1.5rem" }}>Honeygain Referral</h3>
          </div>
          <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
            Passive income by sharing your internet. Use my promo code to get an
            instant $5 bonus!
          </p>

          <div
            style={{
              background: "rgba(0,0,0,0.3)",
              padding: "1rem",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px dashed var(--glass-border)",
            }}
          >
            <code
              style={{
                fontSize: "1.2rem",
                color: "var(--primary)",
                fontWeight: "700",
              }}
            >
              {promoCode}
            </code>
            <button
              onClick={handleCopy}
              style={{
                background: "none",
                border: "none",
                color: "white",
                cursor: "pointer",
              }}
            >
              {copied ? (
                <Check size={20} style={{ color: "#10b981" }} />
              ) : (
                <Copy size={20} />
              )}
            </button>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
            alt="Earning graph"
            style={{
              width: "100%",
              borderRadius: "16px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-10px",
              right: "-10px",
              background: "var(--secondary)",
              padding: "1rem",
              borderRadius: "12px",
              color: "white",
              fontWeight: "bold",
              boxShadow: "0 5px 15px var(--secondary-glow)",
            }}
          >
            $5 BONUS
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ title, price, image, link, platform }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="glass-card"
    style={{
      padding: "1rem",
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
    }}
  >
    <div
      style={{ position: "relative", overflow: "hidden", borderRadius: "12px" }}
    >
      <img
        src={image}
        alt={title}
        style={{ width: "100%", height: "220px", objectFit: "cover" }}
      />
      <div
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          background: platform === "Daraz" ? "#f36d21" : "var(--primary)",
          padding: "0.25rem 0.75rem",
          borderRadius: "20px",
          fontSize: "0.75rem",
          fontWeight: "bold",
        }}
      >
        {platform}
      </div>
    </div>

    <div>
      <h4 style={{ marginBottom: "0.5rem", fontSize: "1.1rem" }}>{title}</h4>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: "1.25rem",
            fontWeight: "700",
            color: "var(--primary)",
          }}
        >
          ${price}
        </span>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="gradient-btn"
          style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}
        >
          Buy Now <ExternalLink size={14} />
        </a>
      </div>
    </div>
  </motion.div>
);

const ProductsSection = () => {
  const products = [
    {
      title: "Ultra-Fast Portable SSD 1TB",
      price: "129.99",
      image:
        "https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?auto=format&fit=crop&q=80&w=400",
      platform: "Commission",
      link: "#",
    },
    {
      title: "Wireless ANC Headphones",
      price: "89.50",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400",
      platform: "Daraz",
      link: "#",
    },
    {
      title: "Smart Watch Elite Series",
      price: "150.00",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400",
      platform: "Daraz",
      link: "#",
    },
    {
      title: "Logitech MX Master 3S",
      price: "99.00",
      image:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=400",
      platform: "Commission",
      link: "#",
    },
  ];

  return (
    <section
      id="products"
      className="container"
      style={{ margin: "6rem auto" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "3rem",
        }}
      >
        <div>
          <h2
            className="section-title"
            style={{ textAlign: "left", marginBottom: "0.5rem" }}
          >
            Top <span className="gradient-text">Commission</span> Products
          </h2>
          <p style={{ color: "var(--text-muted)" }}>
            Handpicked selection of high-quality tech and gadgets.
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <Package className="text-muted" size={24} />
        </div>
      </div>

      <div className="grid-responsive">
        {products.map((product, idx) => (
          <ProductCard key={idx} {...product} />
        ))}
      </div>
    </section>
  );
};

const Features = () => (
  <section className="container" style={{ margin: "6rem auto" }}>
    <div className="grid-responsive">
      <div
        className="glass-card"
        style={{ padding: "2rem", textAlign: "center" }}
      >
        <ShieldCheck
          size={40}
          color="var(--primary)"
          style={{ margin: "0 auto 1rem" }}
        />
        <h3>Verified Deals</h3>
        <p style={{ color: "var(--text-muted)" }}>
          Every product and referral link is manually verified for security.
        </p>
      </div>
      <div
        className="glass-card"
        style={{ padding: "2rem", textAlign: "center" }}
      >
        <CreditCard
          size={40}
          color="var(--secondary)"
          style={{ margin: "0 auto 1rem" }}
        />
        <h3>Secure Payouts</h3>
        <p style={{ color: "var(--text-muted)" }}>
          Honeygain and other services provide guaranteed secure payouts.
        </p>
      </div>
      <div
        className="glass-card"
        style={{ padding: "2rem", textAlign: "center" }}
      >
        <ShoppingBag
          size={40}
          color="var(--accent)"
          style={{ margin: "0 auto 1rem" }}
        />
        <h3>Daraz Exclusive</h3>
        <p style={{ color: "var(--text-muted)" }}>
          Get exclusive discounts through our special affiliate links.
        </p>
      </div>
    </div>
  </section>
);

const Home = () => {
  return (
    <div className="animate-bloom">
      <Hero />
      <ReferralSection />
      <ProductsSection />
      <Features />
    </div>
  );
};

export default Home;
