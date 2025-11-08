"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FoldLoader from "@/components/ui/FoldLoader";

export default function Features() {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const checkTheme = () =>
      setIsDark(document.body.classList.contains("dark"));
    checkTheme();
    window.addEventListener("themeChange", checkTheme);
    return () => window.removeEventListener("themeChange", checkTheme);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      title: "💸 Earn Money",
      desc: "Generate and convert leads effortlessly to earn more revenue.",
      media: "/features/3.gif",
    },
    {
      title: "🔒 Security",
      desc: "Your data is protected with multi-layer encryption and safety protocols.",
      media: "/features/2.gif",
    },
    {
      title: "📊 Smart Analytics",
      desc: "Track performance, analyze trends, and make data-driven decisions.",
      media: "/features/1.gif",
    },
    {
      title: "⚙️ Automation",
      desc: "Automate repetitive processes to save time and boost productivity.",
      media: "/features/4.gif",
    },
    {
      title: "💬 Communication",
      desc: "Connect instantly with clients through smart communication tools.",
      media: "/features/5.gif",
    },
    {
      title: "💰 Dynamic Lead Pricing",
      desc: "Get real-time pricing for leads based on demand and performance.",
      media: "/features/6.gif",
    },
  ];

  // 🌗 Theme Styles
  const themeStyles = isDark
    ? {
        bg: "rgba(20, 25, 35, 0.55)",
        text: "#e2e8f0",
        subText: "#94a3b8",
        cardShadow:
          "0 0 25px rgba(0,191,255,0.4), 0 0 70px rgba(0,191,255,0.2)",
        mainGlow: "0 0 15px rgba(0,191,255,0.6)",
        headingGlow: "0 0 6px #00c6ff, 0 0 12px #0072ff",
      }
    : {
        bg: "rgba(255, 255, 255, 0.85)",
        text: "#0f172a",
        subText: "#334155",
        cardShadow:
          "0 0 25px rgba(0,114,255,0.15), 0 0 40px rgba(0,114,255,0.1)",
        mainGlow: "0 0 12px rgba(0,114,255,0.3)",
        headingGlow: "0 0 6px rgba(0,114,255,0.4)",
      };

  // 🔁 Auto slide every 3.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % features.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [features.length]);

  if (loading)
    return (
      <div style={styles.loaderContainer}>
        <FoldLoader />
        <p style={{ marginTop: 10, color: themeStyles.text }}>
          Loading features...
        </p>
      </div>
    );

  const getIndex = (offset: number) =>
    (active + offset + features.length) % features.length;

  return (
    <div style={{ textAlign: "center", marginBottom: "5rem" }}>
      <h3
        style={{
          fontWeight: "bold",
          fontSize: "1.8rem",
          marginBottom: "2rem",
          color: themeStyles.text,
        }}
      >
        Why Choose <span style={{ color:"#0072ff"}}>Shoora Leads ?</span> 
      </h3>

      <div
        style={{
          position: "relative",
          height: "350px",
          overflow: "hidden",
          width: "80%",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            height: "100%",
          }}
        >
          <AnimatePresence>
            {[getIndex(-1), active, getIndex(1)].map((index, i) => {
              const f = features[index];
              const positions = [
                { x: "-110%", scale: 0.9, zIndex: 0 },
                { x: "0%", scale: 1.1, zIndex: 2 },
                { x: "110%", scale: 0.9, zIndex: 0 },
              ];
              const pos = positions[i];

              return (
                <motion.div
                  key={f.title}
                  initial={{ x: pos.x, opacity: 1, scale: pos.scale }}
                  animate={{ x: pos.x, scale: pos.scale }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: "easeInOut" }}
                  style={{
                    position: "absolute",
                    width: "22rem",
                    background: themeStyles.bg,
                    color: themeStyles.text,
                    borderRadius: "14px",
                    padding: "1.3rem",
                    boxShadow:
                      i === 1
                        ? themeStyles.cardShadow
                        : "0 0 10px rgba(0,0,0,0.15)",
                    backdropFilter: "blur(10px)",
                    border: isDark
                      ? "1px solid rgba(0,191,255,0.25)"
                      : "1px solid rgba(0,114,255,0.15)",
                    zIndex: pos.zIndex,
                    transition: "all 0.3s ease",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                    }}
                  >
                    <img
                      src={f.media}
                      alt={f.title}
                      style={{
                        width: "6rem",
                        height: "6rem",
                        borderRadius: "10px",
                        objectFit: "cover",
                        boxShadow: themeStyles.mainGlow,
                      }}
                    />
                    <h5
                      style={{
                        fontWeight: "bold",
                        fontSize: "1.3rem",
                        textAlign: "left",
                        textShadow:
                          i === 1 ? themeStyles.headingGlow : "none",
                      }}
                    >
                      {f.title}
                    </h5>
                  </div>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: themeStyles.subText,
                      marginTop: "0.8rem",
                      textAlign: "left",
                      opacity: 0.9,
                    }}
                  >
                    {f.desc}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

const styles: any = {
  loaderContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "200px",
  },
};
