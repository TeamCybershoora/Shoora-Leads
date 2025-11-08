"use client";

import { useEffect, useRef, useState } from "react";
import Cookies from "js-cookie";
import { motion } from "framer-motion";

interface StatItem {
  label: string;
  value: number;
}

export default function CSStatsSection({ stats }: { stats: StatItem[] }) {
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [started, setStarted] = useState(false);

  const sectionRef = useRef<HTMLDivElement | null>(null);

  // 🎨 Theme detection + real-time listener
  useEffect(() => {
    const updateTheme = () => {
      const savedTheme = Cookies.get("theme") as "dark" | "light";
      if (savedTheme) setTheme(savedTheme);
    };

    // initial load
    updateTheme();

    // listen for global themeChange events
    window.addEventListener("themeChange", updateTheme);

    // optional fallback: recheck every 100ms (like others)
    const interval = setInterval(updateTheme, 100);

    return () => {
      window.removeEventListener("themeChange", updateTheme);
      clearInterval(interval);
    };
  }, []);

  // 🔢 Animate counters when section visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  // ⏱ Count animation
  useEffect(() => {
    if (!started) return;
    stats.forEach((item, index) => {
      let start = 0;
      const end = item.value;
      const duration = 1200;
      const steps = 80;
      const increment = Math.ceil(end / steps);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCounts((prev) => {
          const updated = [...prev];
          updated[index] = start;
          return updated;
        });
      }, duration / steps);
    });
  }, [started, stats]);

  // 🌈 Neon blue scent theme (same as rest)
  const neonColor = "#00e0ff";
  const neonGradient = `linear-gradient(90deg, ${neonColor}, #0095ff)`;
  const glow = "0 0 10px rgba(0,224,255,0.6), 0 0 20px rgba(0,149,255,0.4)";

  // 🖼 Theme-based colors
  const bgColor = theme === "dark" ? "#0c0c0c" : "#f9f9f9";
  const textColor = theme === "dark" ? "#ffffff" : "#000000";
  const subTextColor = theme === "dark" ? "#b0eaff" : "#007acc";
  const numberColor = theme === "dark" ? "#ffffff" : "#000000";

  return (
    <div
      ref={sectionRef}
      style={{
        width: "100%",
        padding: "80px 0",
        background: bgColor,
        color: textColor,
        transition: "0.4s ease-in-out",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "30px",
          textAlign: "center",
        }}
      >
        {stats.map((item, index) => (
          <div key={index} style={{ width: "23%", minWidth: "200px" }}>
            {/* 🔢 Number count */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: started ? 1 : 0, y: started ? 0 : 10 }}
              transition={{ duration: 0.6 }}
              style={{
                fontSize: "48px",
                fontWeight: "800",
                marginBottom: "8px",
                color: numberColor,
              }}
            >
              {counts[index].toLocaleString()}
              <span
                style={{
                  fontSize: "44px",
                  marginLeft: "4px",
                  background: neonGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textShadow: glow,
                }}
              >
                +
              </span>
            </motion.h1>

            {/* 📊 Label */}
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: started ? 1 : 0, y: started ? 0 : 5 }}
              transition={{ duration: 0.7 }}
              style={{
                fontSize: "16px",
                fontWeight: 500,
                color: subTextColor,
              }}
            >
              {item.label}
            </motion.p>
          </div>
        ))}
      </div>
    </div>
  );
}
