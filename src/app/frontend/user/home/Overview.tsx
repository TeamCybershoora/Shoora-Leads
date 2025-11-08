"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { Container, Row, Col, Card } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import FoldLoader from "@/components/ui/FoldLoader";
import { useRouter } from "next/navigation";

export default function Overview() {
  const [lineIndex, setLineIndex] = useState(0);
  const [successLeads, setSuccessLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [arrowActive, setArrowActive] = useState(false);

  const textLines = [
    "Track and monitor every lead in real time with advanced analytics and instant updates — never miss an opportunity again.",
    "Easily manage, categorize, and analyze your leads to understand performance trends and boost your conversion rates effortlessly.",
    "Enjoy seamless and transparent cashout options, ensuring every deal and payout is quick, clear, and fully secure.",
    "Gain powerful business insights powered by AI, helping you identify top-performing channels and optimize your growth strategy.",
    "Stay ahead of the competition with instant notifications, smart alerts, and automated reports designed to keep you in control 24/7.",
  ];
  const router = useRouter();

  // 🔁 Auto text rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setLineIndex((prev) => (prev + 1) % textLines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // 🚀 Fetch success leads
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const email = Cookies.get("user_email");
        if (!email) {
          toast.error("User email not found!");
          setLoading(false);
          return;
        }

        const res = await axios.post("/api/user/home/getsuccessleads", { email });
        if (!res.data.successLeads?.length) {
          toast.info("No successful leads found.");
          setSuccessLeads([]);
        } else {
          setSuccessLeads(res.data.successLeads);
        }
      } catch (err) {
        console.error("Error fetching leads:", err);
        toast.error("Failed to load leads 😢");
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, []);

  // 🌗 Handle Theme
  useEffect(() => {
    const applyTheme = () => {
      const cookieTheme = Cookies.get("theme") || "light";
      setIsDark(cookieTheme === "dark");
      document.body.classList.remove("dark", "light");
      document.body.classList.add(cookieTheme);
    };
    applyTheme();
    window.addEventListener("themeChange", applyTheme);
    return () => window.removeEventListener("themeChange", applyTheme);
  }, []);

  // 🎨 Theme-specific colors
  const themeStyles = isDark
    ? {
        wrapperBg: "radial-gradient(circle at top, #020617 0%, #000 100%)",
        heading: { color: "#e2e8f0" },
        text: { color: "#94a3b8" },
        leadItemBg: "rgba(255,255,255,0.08)",
        cardBg: "rgba(20,20,25,0.65)",
        shadow:
          "0 0 20px rgba(0,191,255,0.35), 0 0 40px rgba(0,191,255,0.2), inset 0 0 20px rgba(0,191,255,0.1)",
        border: "1px solid rgba(0,191,255,0.3)",
        btnGradient: "linear-gradient(90deg, #0072ff, #00c6ff)",
        priceGradient: "linear-gradient(90deg, #0072ff, #00c6ff)",
        leadText: { color: "#e2e8f0" },
      }
    : {
        wrapperBg: "linear-gradient(180deg, #f8fbff 0%, #e9f2ff 100%)",
        heading: { color: "#0f172a" },
        text: { color: "#334155" },
        leadItemBg: "rgba(255,255,255,0.9)",
        cardBg: "rgba(255,255,255,0.8)",
        shadow:
          "0 0 10px rgba(0,114,255,0.15), 0 0 25px rgba(0,114,255,0.1), inset 0 0 15px rgba(0,114,255,0.05)",
        border: "1px solid rgba(0,114,255,0.15)",
        btnGradient: "linear-gradient(90deg, #0072ff, #00c6ff)",
        priceGradient: "linear-gradient(90deg, #0072ff, #00c6ff)",
        leadText: { color: "#1e293b" },
      };

  return (
    <Container
      fluid
      style={{
        ...styles.wrapper,
        background: themeStyles.wrapperBg,
        transition: "background 0.6s ease",
      }}
    >
      <Row
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        {/* 🧭 Left Section */}
        <Col xs={12} md={6} style={styles.left}>
          <Row>
            <h2 style={{ ...styles.heading, ...themeStyles.heading }}>
              Your <span style={{ color:"#0072ff"}}>Leads Overview</span> 
            </h2>
            <motion.p
              key={lineIndex}
              style={{ ...styles.text, ...themeStyles.text }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {textLines[lineIndex]}
            </motion.p>
          </Row>

          {/* 🚀 Explore Leads Button */}
          <Row
            style={{
              justifyContent: "center",
              width: "100%",
              marginTop: "1.5rem",
            }}
          >
            <motion.button
              style={{
                ...styles.btn,
                background: themeStyles.btnGradient,
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setArrowActive(true)}
              onMouseLeave={() => setArrowActive(false)}
              onClick={() => {
                setArrowActive(true);
                setTimeout(() => router.push("/frontend/user/leads"), 400); // 👈 navigate after animation
              }}
            >
              Explore Leads{" "}
              <motion.span
                animate={
                  arrowActive
                    ? { rotate: -60, y: -5, x: 5 } // 👈 60° upward arrow animation
                    : { rotate: 0, y: 0, x: 0 }
                }
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                style={{ display: "inline-block", marginLeft: "6px" }}
              >
                →
              </motion.span>
            </motion.button>
          </Row>
        </Col>

        {/* 🎯 Right Section */}
        <Col xs={12} md={6} style={styles.right}>
          <Card
            style={{
              ...styles.card,
              background: themeStyles.cardBg,
              boxShadow: themeStyles.shadow,
              border: themeStyles.border,
              backdropFilter: "blur(15px)",
              transition: "all 0.4s ease, box-shadow 0.5s ease",
            }}
          >
            <Card.Body style={{ padding: "1rem" }}>
              <h5 style={{ ...styles.cardTitle, ...themeStyles.heading }}>
                Successful <span style={{ color:"#0072ff"}}>Leads</span> 
              </h5>

              {loading ? (
                <div style={styles.loaderContainer}>
                  <FoldLoader />
                  <p
                    style={{
                      marginTop: "10px",
                      ...themeStyles.text,
                    }}
                  >
                    <span style={{ color:"#0072ff"}}>Leads </span> is loading...
                  </p>
                </div>
              ) : successLeads.length === 0 ? (
                <p style={{ textAlign: "center", color: "#aaa" }}>
                  No successful <span style={{ color:"#0072ff"}}>Leads</span>  found.
                </p>
              ) : (
                <div style={styles.leadsList}>
                  <AnimatePresence>
                    {successLeads.map((lead, i) => (
                      <motion.div
                        key={lead._id || i}
                        style={{
                          ...styles.leadItem,
                          background: themeStyles.leadItemBg,
                          boxShadow: themeStyles.shadow,
                        }}
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                      >
                        <div style={{ ...styles.leadInfo, ...themeStyles.leadText }}>
                          <strong>{lead.name}</strong>
                          <span
                            style={{
                              fontSize: "0.85rem",
                              opacity: 0.8,
                            }}
                          >
                            {lead.phone}
                          </span>
                        </div>
                        <div
                          style={{
                            ...styles.priceTag,
                            background: themeStyles.priceGradient,
                          }}
                        >
                          ₹{lead.price}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

const styles: any = {
  wrapper: {
    minHeight: "50vh",
    padding: "1rem",
    marginTop: "-6rem",
  },
  left: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "1.5rem",
    textAlign: "center",
  },
  right: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "1rem",
  },
  heading: {
    fontSize: "2.2rem",
    fontWeight: "700",
    marginBottom: "1rem",
    letterSpacing: "0.5px",
  },
  text: {
    fontSize: "1.15rem",
    lineHeight: 1.6,
    minHeight: "50px",
    transition: "color 0.3s ease",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    backdropFilter: "blur(14px)",
    borderRadius: "20px",
    transition: "all 0.4s ease",
  },
  cardTitle: {
    marginBottom: "1rem",
    fontWeight: "600",
    fontSize: "1.2rem",
    textAlign: "center",
  },
  leadsList: {
    display: "flex",
    flexDirection: "column",
    gap: "0.8rem",
    maxHeight: "250px",
    overflowY: "auto",
    paddingRight: "4px",
  },
  leadItem: {
    padding: "0.7rem 1rem",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    transition: "transform 0.2s ease",
  },
  leadInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  priceTag: {
    color: "#fff",
    padding: "3px 10px",
    borderRadius: "10px",
    fontSize: "0.85rem",
    fontWeight: "600",
  },
  btn: {
    border: "none",
    padding: "0.7rem 2rem",
    fontSize: "1rem",
    borderRadius: "30px",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
    boxShadow: "0 4px 14px rgba(0,114,255,0.3)",
    transition: "all 0.3s ease",
    width: "fit-content",
  },
  loaderContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "150px",
  },
};
