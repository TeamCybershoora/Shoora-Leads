"use client";

import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { motion } from "framer-motion";
import FoldingLoader from "@/components/ui/FoldLoader";
import { useRouter } from "next/navigation";

const FEATURES = [
  {
    title: "Lead Capture",
    desc: "Auto-capture leads from forms, file uploads, and manual entry. Map fields quickly and import Excel sheets.",
    icon: "📥",
  },
  {
    title: "Pipeline & Tracking",
    desc: "Visual pipeline to move leads across stages. Filter, sort, and bulk-update easily.",
    icon: "📈",
  },
  {
    title: "Contact Profiles",
    desc: "Centralized profile with notes, calls, files and history for every lead.",
    icon: "👤",
  },
  {
    title: "Follow-ups & Reminders",
    desc: "Automated reminders & scheduled follow-ups so you never miss an opportunity.",
    icon: "⏰",
  },
  {
    title: "Analytics & Reports",
    desc: "Conversion metrics, revenue attribution and exportable reports for your team.",
    icon: "📊",
  },
  {
    title: "Integrations",
    desc: "Connect to WhatsApp, Email, Zapier, Google Sheets and more.",
    icon: "🔗",
  },
];

const INTEGRATIONS = [
  { name: "Google Sheets", tag: "Sheets" },
  { name: "WhatsApp API", tag: "Chat" },
  { name: "Stripe (Payments)", tag: "Payments" },
  { name: "Zapier", tag: "Automation" },
  { name: "HubSpot", tag: "CRM" },
];

const TESTIMONIALS = [
  {
    name: "Ritu Sharma",
    role: "Marketing Head, BrightLocal",
    text: "We imported 5K leads and started converting within days. The pipeline + reminders are awesome.",
    avatar: "/teamimages/avtar.jpeg",
  },
  {
    name: "Amit Verma",
    role: "Founder, StartupX",
    text: "Easy UX and exportable reports — saves our ops team hours every week.",
    avatar: "/teamimages/avtar.jpeg",
  },
];

export default function ServicesPage() {
  const router = useRouter();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [loading, setLoading] = useState(true);
  const neon = "#00e0ff";
  const neonGlow = "0 0 14px rgba(0,224,255,0.32), 0 0 30px rgba(0,149,255,0.18)";

  useEffect(() => {
    const saved = (Cookies.get("theme") as "light" | "dark") || "light";
    setTheme(saved);
    const onTheme = () => setTheme((Cookies.get("theme") as "light" | "dark") || "light");
    window.addEventListener("themeChange", onTheme);
    const t = setTimeout(() => setLoading(false), 600);
    return () => {
      window.removeEventListener("themeChange", onTheme);
      clearTimeout(t);
    };
  }, []);

  const pageBg = theme === "dark" ? "#060607" : "#f6fbff";
  const cardBg = theme === "dark" ? "rgba(255,255,255,0.03)" : "#fff";
  const textColor = theme === "dark" ? "#e8faff" : "#042038";
  const subtle = theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(2,10,20,0.06)";

  if (loading) {
    return (
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: pageBg,
        }}
      >
        <FoldingLoader text="Preparing Services..." />
      </div>
    );
  }

  return (
    <div style={{ background: pageBg, color: textColor, minHeight: "100vh" }}>
      <div style={styles.container}>
        {/* HERO */}
        <section style={{ ...styles.hero, background: "transparent" }}>
          <div style={styles.heroLeft}>
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              style={{
                fontSize: 34,
                lineHeight: 1.1,
                margin: 0,
                fontWeight: 800,
                background: `linear-gradient(90deg, ${neon}, #008cff)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: theme === "dark" ? neonGlow : "none",
              }}
            >
              Leads — capture, nurture & convert <br /> — all in one panel.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.12, duration: 0.45 }}
              style={{ marginTop: 14, color: theme === "dark" ? "#cfeeff" : "#2b4b63" }}
            >
              Built for operators who want fast imports, clean pipelines and measurable conversions.
              Integrations, analytics and team workflows included.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" }}
            >
              <button
                style={{ ...styles.cta, boxShadow: neonGlow }}
                onClick={() => router.push("/app/frontend/user/contact")}
              >
                Contact Us
              </button>
              <button
                style={{ ...styles.ctaAlt, borderColor: neon }}
                onClick={() =>
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Features
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.12 }}
            style={{
              ...styles.heroRight,
              background: cardBg,
              border: `1px solid ${subtle}`,
              boxShadow: theme === "dark"
                ? "0 10px 30px rgba(0,0,0,0.6)"
                : "0 6px 26px rgba(2,10,20,0.06)",
            }}
          >
            <h4 style={{ marginBottom: 10 }}>Quick Snapshot</h4>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <StatCard label="Imports" value="Excel, CSV" theme={theme} />
              <StatCard label="Integrations" value="Zapier, WhatsApp" theme={theme} />
              <StatCard label="Team" value="Assign & Track" theme={theme} />
              <StatCard label="Reports" value="Live dashboards" theme={theme} />
            </div>
          </motion.div>
        </section>

        {/* FEATURES */}
        <section id="features" style={{ marginTop: 50 }}>
          <h3 style={styles.sectionTitle}>Core Features</h3>
          <div style={{ ...styles.grid, gap: 24 }}>
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                style={{
                  ...styles.featureCard,
                  background: cardBg,
                  border: `1px solid ${subtle}`,
                }}
              >
                <div style={styles.featureIcon}>{f.icon}</div>
                <div>
                  <h4 style={{ margin: 0, fontSize: 18 }}>{f.title}</h4>
                  <p style={{ marginTop: 6, color: theme === "dark" ? "#cfeeff" : "#334e63" }}>
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* INTEGRATIONS */}
        <section style={{ marginTop: 50 }}>
          <h3 style={styles.sectionTitle}>Integrations</h3>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 14 }}>
            {INTEGRATIONS.map((i) => (
              <div
                key={i.name}
                style={{
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: `1px solid ${subtle}`,
                  background: cardBg,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <strong style={{ color: neon }}>{i.name}</strong>
                <small style={{ color: theme === "dark" ? "#bfeeff" : "#0366a6" }}>{i.tag}</small>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section style={{ marginTop: 50 }}>
          <h3 style={styles.sectionTitle}>What our clients say</h3>
          <div style={{ display: "grid", gap: 20, marginTop: 18 }}>
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                style={{
                  padding: 18,
                  borderRadius: 12,
                  background: cardBg,
                  border: `1px solid ${subtle}`,
                }}
              >
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <img
                    src={t.avatar}
                    alt={t.name}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 12,
                      objectFit: "cover",
                    }}
                  />
                  <div>
                    <strong>{t.name}</strong>
                    <div style={{ fontSize: 13, opacity: 0.8 }}>{t.role}</div>
                  </div>
                </div>
                <p style={{ marginTop: 12, opacity: 0.9 }}>{t.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT OVERVIEW */}
        <section id="contact" style={{ marginTop: 50 }}>
          <div
            style={{
              background: cardBg,
              border: `1px solid ${subtle}`,
              padding: 22,
              borderRadius: 14,
              textAlign: "center",
            }}
          >
            <h3 style={{ marginTop: 0 }}>Ready to connect with us?</h3>
            <p style={{ opacity: 0.9, maxWidth: 600, margin: "8px auto" }}>
              Have questions or need assistance with setup? Our team will help you import data,
              configure automations, and customize workflows for your business.
            </p>
            <button
              style={{ ...styles.cta, boxShadow: neonGlow, marginTop: 14 }}
              onClick={() => router.push("/frontend/user/contact")}
            >
              Go to Contact Page
            </button>
          </div>
        </section>

        <footer style={{ marginTop: 50, textAlign: "center", paddingBottom: 40, opacity: 0.7 }}>
          © {new Date().getFullYear()} Cybershoora. All rights reserved.
        </footer>
      </div>

      <style jsx>{`
        @media (max-width: 980px) {
          section:first-child {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 640px) {
          h1 {
            font-size: 26px !important;
          }
          .grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

/* Helper Component */
function StatCard({ label, value, theme }: { label: string; value: string; theme: string }) {
  return (
    <div style={{ padding: 10, borderRadius: 8, display: "flex", flexDirection: "column", gap: 4 }}>
      <small style={{ color: theme === "dark" ? "#9feaff" : "#0366a6" }}>{label}</small>
      <strong style={{ fontSize: 16 }}>{value}</strong>
    </div>
  );
}

/* STYLES */
const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: 1120,
    margin: "0 auto",
    padding: "36px 20px",
  },
  hero: {
    display: "grid",
    gridTemplateColumns: "1fr 380px",
    gap: 30,
    alignItems: "start",
  },
  heroLeft: {},
  heroRight: { padding: 20, borderRadius: 12 },
  cta: {
    background: "linear-gradient(90deg,#00e0ff,#008cff)",
    border: "none",
    color: "#00111b",
    padding: "10px 16px",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
  },
  ctaAlt: {
    background: "transparent",
    border: "2px solid #00e0ff",
    color: "#00d4ff",
    padding: "8px 14px",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
  },
  sectionTitle: {
    margin: 0,
    fontSize: 22,
    fontWeight: 800,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 24,
    marginTop: 14,
  },
  featureCard: {
    padding: 16,
    borderRadius: 12,
    display: "flex",
    gap: 14,
    alignItems: "flex-start",
    minHeight: 110,
  },
  featureIcon: {
    fontSize: 28,
    width: 52,
    height: 52,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(0,0,0,0.04)",
  },
};
