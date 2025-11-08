"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaReply, FaComments } from "react-icons/fa";
import axios from "axios";
import FoldingLoader from "@/components/ui/FoldLoader"; // 💫 Import your loader

export default function ContactUs() {
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [showWidget, setShowWidget] = useState(false);

  // 🌗 Load theme & fetch messages on mount
  useEffect(() => {
    const savedTheme = Cookies.get("theme") as "dark" | "light" | undefined;
    if (savedTheme) setTheme(savedTheme);

    const userEmail = Cookies.get("user_email");
    if (userEmail) fetchUserMessages(userEmail);
  }, []);

  const fetchUserMessages = async (email: string) => {
    try {
      const res = await axios.get(`/api/user/contact/getmessages?email=${email}`);
      setMessages(res.data.messages || []);
    } catch (err) {
      console.error("Error fetching messages", err);
    }
  };

  // 🎨 Listen for theme change event
  useEffect(() => {
    const handleThemeChange = () => {
      const savedTheme = Cookies.get("theme") as "dark" | "light";
      if (savedTheme) setTheme(savedTheme);
    };
    window.addEventListener("themeChange", handleThemeChange);
    return () => window.removeEventListener("themeChange", handleThemeChange);
  }, []);

  // 📩 Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const userEmail = Cookies.get("user_email");

    setLoading(true);
    try {
      await axios.post("/api/user/contact/send", { name, email, message, userEmail });
      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
      fetchUserMessages(email);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 💫 Theme styles
  const neonGradient = "linear-gradient(135deg, #00e0ff, #0095ff)";
  const glow =
    "0 0 10px rgba(0,224,255,0.7), 0 0 20px rgba(0,149,255,0.5), 0 0 40px rgba(0,149,255,0.3)";
  const cardBg = theme === "dark" ? "rgba(20,20,20,0.7)" : "rgba(255,255,255,0.8)";
  const cardText = theme === "dark" ? "#ffffff" : "#121212";
  const inputBg = theme === "dark" ? "#2a2a2a" : "#f8f9fa";
  const inputText = theme === "dark" ? "#ffffff" : "#121212";

  // 🌀 Show loader while loading
  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            theme === "dark"
              ? "radial-gradient(circle at center, #000000 0%, #0a0a0a 100%)"
              : "radial-gradient(circle at center, #f4f9ff 0%, #e6f3ff 100%)",
          transition: "background 0.5s ease",
        }}
      >
        <FoldingLoader text="Sending message..." />
      </div>
    );
  }

  // 🧱 Contact Page
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: theme === "dark" ? "#0a0a0a" : "#f4f9ff",
        color: cardText,
        padding: "60px 0",
        position: "relative",
        transition: "background-color 0.4s ease",
      }}
    >
      <Container>
        <h1
          className="mb-5 text-center"
          style={{
            fontWeight: "700",
            background: neonGradient,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "#0072ff",
          }}
        >
          Contact Us
        </h1>

        <Row className="g-5">
          {/* Left Side */}
          <Col md={5}>
            <Card
              style={{
                background: cardBg,
                color: cardText,
                border: "1px solid rgba(0,224,255,0.2)",
                padding: "30px",
                borderRadius: "18px",
                boxShadow: glow,
                backdropFilter: "blur(15px)",
              }}
            >
              <h3
                style={{
                  marginBottom: "20px",
                  fontWeight: 600,
                  background: neonGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "#0072ff",
                }}
              >
                About CyberShoora
              </h3>
              <p style={{ lineHeight: "1.8", fontSize: "16px" }}>
                CyberShoora is a leading technology solutions company,
                providing top-notch digital marketing, software development,
                and IT consulting services.
              </p>

              <div style={{ marginTop: "30px" }}>
                <p style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <FaEnvelope /> info@cybershoora.com
                </p>
                <p style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <FaPhone /> +91 98765 43210
                </p>
                <p style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <FaMapMarkerAlt /> 123 Cyber Street, Ghaziabad, UP, India
                </p>
              </div>
            </Card>
          </Col>

          {/* Right Side */}
          <Col md={7}>
            <Card
              style={{
                background: cardBg,
                color: cardText,
                border: "1px solid rgba(0,224,255,0.2)",
                padding: "30px",
                borderRadius: "18px",
                boxShadow: glow,
                backdropFilter: "blur(15px)",
              }}
            >
              <h3
                style={{
                  marginBottom: "20px",
                  fontWeight: 600,
                  background: neonGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "#0072ff",
                }}
              >
                Get in Touch
              </h3>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="name">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={{
                      backgroundColor: inputBg,
                      color: inputText,
                      border: "1px solid rgba(0,224,255,0.3)",
                    }}
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                      backgroundColor: inputBg,
                      color: inputText,
                      border: "1px solid rgba(0,224,255,0.3)",
                    }}
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="message">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={6}
                    placeholder="Write your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    style={{
                      backgroundColor: inputBg,
                      color: inputText,
                      border: "1px solid rgba(0,224,255,0.3)",
                    }}
                  />
                </Form.Group>

                <Button
                  type="submit"
                  disabled={loading}
                  style={{
                    background: neonGradient,
                    border: "none",
                    color: "#fff",
                    transition: "all 0.3s",
                  }}
                >
                  Send Message
                </Button>

                {success && (
                  <p style={{ marginTop: "15px", color: "#00e0ff" }}>
                    ✅ Your message has been sent successfully!
                  </p>
                )}
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Floating Chat Icon */}
      <div
        onClick={() => setShowWidget((p) => !p)}
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          background: neonGradient,
          color: "#fff",
          borderRadius: "50%",
          width: "55px",
          height: "55px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          boxShadow: glow,
          zIndex: 9999,
          transition: "transform 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
      >
        <FaComments size={24} />
      </div>

      {/* Floating Chat Widget */}
      {showWidget && (
        <div
          className="chat-widget"
          style={{
            position: "fixed",
            bottom: "95px",
            right: "30px",
            width: "320px",
            height: "380px",
            background:
              theme === "dark"
                ? "rgba(20, 20, 20, 0.85)"
                : "rgba(255,255,255,0.95)",
            borderRadius: "15px",
            border: "1px solid rgba(0,224,255,0.3)",
            boxShadow: glow,
            padding: "15px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backdropFilter: "blur(12px)",
            zIndex: 9999,
            animation: "slideUp 0.35s ease-out",
          }}
        >
          <h6
            style={{
              textAlign: "center",
              marginBottom: "8px",
              fontWeight: 700,
              background: neonGradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "#0072ff",
            }}
          >
            💬 Your Messages
          </h6>

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              paddingRight: "6px",
              scrollbarWidth: "thin",
              marginBottom: "10px",
            }}
          >
            {!Array.isArray(messages) || messages.length === 0 ? (
              <div
                style={{
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  color: "gray",
                  fontStyle: "italic",
                }}
              >
                <p>No messages yet</p>
              </div>
            ) : (
              messages.map((msg, i) => (
                <div key={i} style={{ marginBottom: "12px" }}>
                  {/* User Message */}
                  <div
                    style={{
                      background:
                        theme === "dark"
                          ? "rgba(0,224,255,0.15)"
                          : "rgba(0,149,255,0.1)",
                      color: theme === "dark" ? "#e0faff" : "#000",
                      borderRadius: "12px 12px 0 12px",
                      padding: "8px 12px",
                      alignSelf: "flex-end",
                      maxWidth: "85%",
                      marginLeft: "auto",
                      wordWrap: "break-word",
                      backdropFilter: "blur(6px)",
                    }}
                  >
                    <strong>You:</strong> {msg.message}
                  </div>

                  {/* Admin Reply */}
                  {msg.adminReply ? (
                    <div
                      style={{
                        background:
                          theme === "dark"
                            ? "rgba(0,224,255,0.08)"
                            : "rgba(0,149,255,0.08)",
                        color: "#00e0ff",
                        borderRadius: "12px 12px 12px 0",
                        padding: "8px 12px",
                        alignSelf: "flex-start",
                        maxWidth: "85%",
                        marginTop: "5px",
                        backdropFilter: "blur(6px)",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <FaReply /> <strong>Admin:</strong> {msg.adminReply}
                    </div>
                  ) : (
                    <p
                      style={{
                        color: "gray",
                        fontStyle: "italic",
                        marginTop: "5px",
                        marginLeft: "5px",
                      }}
                    >
                      No reply yet
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Animation keyframes */}
      <style jsx global>{`
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
