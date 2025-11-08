/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import "bootstrap/dist/css/bootstrap.min.css";

import { useState, useEffect } from "react";
import { Container, Row, Col, Form, Button, Modal } from "react-bootstrap";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const [signupData, setSignupData] = useState<{
    name: any;
    email: any;
    password: any;
  }>({ name: "", email: "", password: "" });

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const router = useRouter();
 const handleResendOtp = async () => {
    
    const name = signupData.name;
    const email = signupData.email;

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:3000/api/auth/send-otp", {
        email,
        name,
      });

      if (res.data.success) {
        alert("OTP resent successfully");
      } else {
        alert(res.data.message || "Failed to send OTP");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Error sending OTP");
    } finally {
      setLoading(false);
    }
  }; 

  // STEP 1: Send OTP
  const handleSendOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    setSignupData({ name, email, password });

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:3000/api/auth/send-otp", {
        email,
        name,
      });

      if (res.data.success) {
        setShowOtpModal(true);
      } else {
        alert(res.data.message || "Failed to send OTP");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Error sending OTP");
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify OTP
  const handleVerifyOtp = async () => {
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:3000/api/auth/verify-otp", {
        email: signupData.email,
        otp,
      });

      if (res.data.success) {
        await handleFinalSignup(); // step 3 call
      } else {
        alert("Invalid OTP");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Error verifying OTP");
    } finally {
      setLoading(false);
    }
  };

  // STEP 3: Final Signup
  const handleFinalSignup = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/signup",
        signupData
      );
      if (res.data.success) {
        alert("✅ Signup successful!");
        setShowOtpModal(false);
        router.push("/frontend/user");
      } else {
        alert(res.data.message || "Signup failed");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Error saving user");
    }
  };

  return (
    <div style={styles.backSideCol}>
      <div style={isDesktop ? styles.desktopPage : styles.mobilePage}>
        <Container fluid style={styles.container}>
          <Row style={styles.row}>
            {/* Left Section (Desktop only) */}
            {isDesktop && (
              <Col md={6} style={styles.leftSection}>
                <h1 style={styles.heading}>Create Your Account</h1>
                <p style={styles.subtitle}>
                  Begin today, because your future starts here. Are you ready?
                </p>
              </Col>
            )}

            {/* Right Section (Form) */}
            <Col xs={12} md={4} style={styles.formWrapper}>
              {!isDesktop && (
                <>
                  <h1
                    style={{
                      ...styles.heading,
                      fontSize: "1.75rem",
                      textAlign: "center",
                    }}
                  >
                    Create Your Account
                  </h1>
                  <p style={{ ...styles.subtitle, textAlign: "center" }}>
                    Begin today, because your future starts here. Are you ready?
                  </p>
                </>
              )}

              <Form onSubmit={handleSendOtp} style={styles.form}>
                {/* Full Name */}
                <Form.Group style={styles.formGroup} controlId="name">
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    style={styles.input}
                  />
                </Form.Group>

                {/* Email */}
                <Form.Group style={styles.formGroup} controlId="email">
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    required
                    style={styles.input}
                  />
                </Form.Group>

                {/* Password with toggle */}
                <Form.Group style={styles.formGroup} controlId="password">
                  <div style={styles.passwordWrapper}>
                    <Form.Control
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Password"
                      required
                      style={{ ...styles.input, marginBottom: 0 }}
                    />
                    <span
                      style={styles.eyeIcon}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaEye /> : <FaEyeSlash />}
                    </span>
                  </div>
                </Form.Group>

                <Button type="submit" style={styles.signupBtn} disabled={loading}>
                  {loading ? "Please wait..." : "Get Started"}
                </Button>
              </Form>

              <div style={styles.divider}>or</div>

             <Button
                variant="outline-secondary"
                style={styles.googleBtn}
                onClick={() => signIn("google")} // 👈 no hardcoded callback
              >
              <FcGoogle size={20} /> 
              <span style={styles.googleText}>Continue with Google</span>
             </Button>
              <p style={styles.loginText}>
                Already have an account?{" "}
                <Link href="/frontend/auth/login" style={styles.loginLink}>
                  Log In
                </Link>
              </p>
            </Col>
          </Row>
        </Container>
      </div>

      {/* OTP Modal */}
      <Modal
        show={showOtpModal}
        onHide={() => setShowOtpModal(false)}
        centered
        backdrop="static"
        keyboard={false}
        >
        <Modal.Header closeButton style={styles.otpHeader}>
            <Modal.Title style={styles.otpTitle}>Verify OTP</Modal.Title>
        </Modal.Header>

        <Modal.Body style={styles.otpBody}>
            <p style={styles.otpText}>
            Please enter the 6-digit code sent to your email
            </p>
            <Form.Group style={styles.input}>
            <Form.Control
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                style={styles.otpInput}
                maxLength={6}
            />
            </Form.Group>
        </Modal.Body>

        {/* Footer with Cancel + Resend */}
        <div style={styles.footerTop}>
            <Button
            variant="secondary"
            onClick={() => setShowOtpModal(false)}
            style={styles.cancelBtn}
            >
            Cancel
            </Button>
            <Button
            onClick={handleResendOtp}
            style={styles.resendBtn}
            disabled={loading}
            >
            {loading ? "Resending..." : "Resend OTP"}
            </Button>
        </div>

        {/* Full width verify */}
        <Modal.Footer style={styles.otpFooter}>
            <Button
            onClick={handleVerifyOtp}
            style={styles.verifyBtn}
            disabled={loading}
            >
            {loading ? "Verifying..." : "Verify"}
            </Button>
        </Modal.Footer>
        </Modal>
    </div>
  );
}  
const styles: { [key: string]: React.CSSProperties } = {
  backSideCol: { backgroundColor: "#abb7ea", height: "100vh" },
  mobilePage: {
    background:
      "url('/images/bg-login-mobile.svg') no-repeat center center / cover",
    height: "100vh",
    width: "100%",
  },
  desktopPage: {
    background:
      "url('/images/bg-login-desktop.svg') no-repeat center center / cover",
    height: "100vh",
    width: "100%",
  },
  container: { display: "flex", alignItems: "center", height: "100%" },
  row: { width: "100%" },
  leftSection: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    paddingLeft: "3rem",
    paddingRight: "3rem",
  },
  heading: {
    color: "rgb(3, 50, 95)",
    fontWeight: "bold",
    fontSize: "2.5rem",
  },
  subtitle: { marginTop: "1rem", fontWeight: "500", color: "#333" },
  formWrapper: {
    marginLeft: "1rem",
    borderRadius: "1rem",
    padding: "2rem",
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
    display: "flex",
    flexDirection: "column",
    marginTop: "-2rem",
  },
  form: { marginTop: "1rem" },
  formGroup: { marginBottom: "1rem" },
  input: {
    background: "rgba(255,255,255,0.25)",
    border: "1px solid rgba(255,255,255,0.3)",
    color: "#000",
    borderRadius: "8px",
    padding: "0.75rem",
  },
  passwordWrapper: { position: "relative" },
  eyeIcon: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    color: "#555",
  },
  signupBtn: {
    width: "100%",
    background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
    color: "white",
    fontWeight: "bold",
    border: "none",
    padding: "0.75rem",
    borderRadius: "8px",
  },
  googleBtn: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    marginTop: "0.5rem",
    background: "rgba(255,255,255,0.25)",
    border: "1px solid rgba(255,255,255,0.3)",
    color: "#000",
    borderRadius: "8px",
    padding: "0.75rem",
  },
  divider: { textAlign: "center", margin: "1rem 0", color: "#6c757d" },
  loginText: {
    textAlign: "center",
    marginTop: "1rem",
    fontSize: "0.9rem",
    color: "#333",
  },
  loginLink: {
    fontWeight: "bold",
    background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textDecoration: "none",
  },
  googleText: { fontSize: "0.95rem", fontWeight: "500" },
  otpTitle: { color: "white", fontWeight: "bold" },
  otpText: { marginBottom: "1rem", fontWeight: "500" },
  cancelBtn: {
  background: "#cc0ffa",
  color: "#fff",
  fontWeight: "500",
  border: "none",   // ❌ border hata diya
  padding: "0.6rem 1.2rem",
  borderRadius: "8px",
  transition: "all 0.3s ease-in-out",
},
verifyBtn: {
  width: "100%",
  background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
  color: "white",
  fontWeight: "bold",
  border: "none",
  padding: "0.75rem",
  borderRadius: "8px",
  transition: "all 0.3s ease-in-out",
},
resendBtn: {
  background: "#0d37fe",
  color: "white",   // 🔥 white text better lagega
  fontWeight: "500",
  border: "none",   // ❌ border hata diya
  padding: "0.6rem 1.2rem",
  borderRadius: "8px",
  transition: "all 0.3s ease-in-out",
},
footerTop: {
  display: "flex",
  justifyContent: "space-between",
  padding: "0.75rem 1rem",
  background: "#b3b9e7",
  borderTop: "none",   // ❌ white line remove
},
otpFooter: {
  borderTop: "none",   // ❌ line remove
  padding: "0.75rem 1rem 1rem",
  background: "#b3b9e7",
},
otpHeader: {
  background: "linear-gradient(to right, rgb(121 5 126), rgb(9 42 154))",
  borderBottom: "none",  // ❌ line remove
  color: "white",
},
otpBody: { 
  textAlign: "center", 
  background: "#b3b9e7" 
},
otpInput: {
  textAlign: "center",
  fontSize: "1.25rem",
  letterSpacing: "4px",
  padding: "0.5rem",
  background: "rgba(255,255,255,0.25)",
  border: "none",   // ❌ input ke border bhi smooth
  borderRadius: "8px",
},

};