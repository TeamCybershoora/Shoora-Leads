"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import FoldLoader from "@/components/ui/FoldLoader";

export default function AboutUs() {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);

  // 🎨 Detect theme
  useEffect(() => {
    const checkTheme = () =>
      setIsDark(document.body.classList.contains("dark"));
    checkTheme();
    window.addEventListener("themeChange", checkTheme);
    return () => window.removeEventListener("themeChange", checkTheme);
  }, []);

  // ⏳ Loader Delay
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // ✅ Theme Styles (optimized)
  const themeStyles = isDark
    ? {
        bg: "rgba(255,255,255,0.03)",
        text: "#f9fafb",
        glow: "0 0 15px rgba(0,234,255,0.15)",
        gradient: "linear-gradient(90deg, #00eaff, #00b2ff)",
        border: "1px solid rgba(255,255,255,0.08)",
      }
    : {
        bg: "rgba(255,255,255,0.9)",
        text: "#111827",
        glow: "0 0 25px rgba(0,100,255,0.10)",
        gradient: "linear-gradient(90deg, #009dff, #006bff)",
        border: "1px solid rgba(0,0,0,0.08)",
      };

  // ✅ Loader UI
  if (loading)
    return (
      <div style={styles.loaderContainer}>
        <FoldLoader />
        <p style={{ marginTop: "-10rem", color: themeStyles.text }}>
          Preparing About Us...
        </p>
      </div>
    );

  return (
    <div
      style={{
        textAlign: "center",
        minHeight: "100vh",
        padding: "3rem 1rem",
        overflow: "hidden",
      }}
    >
      {/* ✅ Title */}
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontWeight: "bold",
          fontSize: "2.2rem",
          color: themeStyles.text,
          marginBottom: "1.2rem",
        }}
      >
        🌐 About{" "}
        <span
          style={{
            background: themeStyles.gradient,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "#0072ff",
            textShadow: themeStyles.glow,
          }}
        >
          CS Leads
        </span>
      </motion.h2>

      {/* ✅ Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        style={{
          color: themeStyles.text,
          opacity: 1,
          mixBlendMode: "normal",
          maxWidth: "700px",
          margin: "0 auto 3rem auto",
          fontSize: "1.1rem",
          lineHeight: 1.6,
        }}
      >
        Your trusted partner for smart, secure, and revenue-driven lead
        generation. We simplify the way you connect, convert, and grow.
      </motion.p>

      {/* ✅ Cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "2rem",
        }}
      >
        {[
          {
            title: "💡 Who We Are",
            desc: "CS Leads is a performance-focused platform built to help businesses find genuine and verified leads efficiently.",
            img: "/features/1.gif",
          },
          {
            title: "🎯 Our Mission",
            desc: "We aim to empower every sales and marketing professional with the right tools, automation, and data insights to succeed.",
            img: "/features/4.gif",
          },
          {
            title: "🚀 Why Choose Us",
            desc: "Because we blend automation, transparency, and security to deliver leads that truly convert into business growth.",
            img: "/features/2.gif",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
            style={{
              width: "22rem",
              background: themeStyles.bg,
              color: themeStyles.text,
              borderRadius: "14px",
              boxShadow: themeStyles.glow,
              backdropFilter: "blur(12px)",
              padding: "1.5rem",
              textAlign: "left",
              border: themeStyles.border,
              transition: "0.3s ease",
            }}
          >
            <img
              src={item.img}
              alt={item.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: "1rem",
              }}
            />

            <h4
              style={{
                fontSize: "1.28rem",
                fontWeight: "bold",
                background: themeStyles.gradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: "0.5rem",
              }}
            >
              {item.title}
            </h4>

            <p style={{ opacity: 0.9, fontSize: "0.95rem" }}>{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* ✅ Vision Box */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{
          marginTop: "4rem",
          background: themeStyles.bg,
          color: themeStyles.text,
          borderRadius: "14px",
          padding: "2rem",
          maxWidth: "800px",
          marginInline: "auto",
          boxShadow: themeStyles.glow,
          backdropFilter: "blur(10px)",
          border: themeStyles.border,
        }}
      >
        <h3
          style={{
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "#0072ff",
            marginBottom: "1rem",
          }}
        >
          Our Vision 🌍
        </h3>

        <p style={{ opacity: 0.9 }}>
          To revolutionize the lead industry with AI-powered insights,
          transparent pricing, and seamless user experience — making every lead
          worth your investment.
        </p>
      </motion.div>
    </div>
  );
}

// ✅ Loader Style
const styles: any = {
  loaderContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "200px",
  },
};
