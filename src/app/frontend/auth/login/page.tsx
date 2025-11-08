"use client";

import { useState, useEffect, use } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import { Modal } from "react-bootstrap";
import { FcGoogle } from "react-icons/fc";
import Cookies from "js-cookie";
import "bootstrap/dist/css/bootstrap.min.css";

export default function LoginPage() {
  const [error, setError] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showOtpModalLogin, setShowOtpModalLogin] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showResetModal, setShowResetModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);


  const router = useRouter();

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
const handleSendOtp = async () => {
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:3000/api/auth/send-otp", {
        email,
      });

      if (res.data.success) {
        alert("OTP sent successfully");
        setShowEmailModal(false);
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
  const handleSendOtpLogin = async () => {
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:3000/api/auth/send-otp", {
        email,
      });

      if (res.data.success) {
        alert("OTP sent successfully");
      } else {
        alert(res.data.message || "Failed to send OTP");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Error sending OTP");
    } finally {
      setLoading(false);
    }
  }; 

  // 🔹 LOGIN SUBMIT
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const enteredEmail = formData.get("email") as string;
    setEmail(enteredEmail);
    const enteredPassword = formData.get("password") as string;
    console.log("Logging in with:", { enteredEmail, enteredPassword }); // Debug log

    try {
      const res = await axios.post("http://localhost:3000/api/auth/login", {
        email: enteredEmail,
        password: enteredPassword,
      });

      if (res.data.success) {
        setEmail(enteredEmail);
        setShowOtpModalLogin(true);
      } else {
        setError(true);
        toast.error("Invalid credentials ❌");
      }
    } catch (err) {
      setError(true);
      toast.error("Login failed ❌");
    }
  };

  // 🔹 VERIFY OTP

const handleVerifyOtpLogin = async () => {
  try {
    setLoading(true);
    const res = await axios.post("http://localhost:3000/api/auth/verify-otp-login", {
      email,
      otp,
    });

    if (res.data.success) {
      const userData = res.data.data; // { email, name, image, ... }

      // 👇 alag alag cookies me save karo
      if (userData.email) {
        Cookies.set("user_email", userData.email, { expires: 7, secure: true, sameSite: "strict" });
      }
      if (userData.name) {
        Cookies.set("user_name", userData.name, { expires: 7, secure: true, sameSite: "strict" });
      }
      
      toast.success("OTP Verified 🎉", {
        style: {
          background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
          color: "#fff",
        },
      });
      setShowOtpModal(false);
      if(userData.role==='superadmin'){
        router.push("/frontend/superadmin");
      }
      if(userData.role==='admin'){
        router.push("/frontend/admin");
      }
      if(userData.role==='user'){
      router.push("/frontend/user");
      }
    } else {
      toast.error("Invalid OTP ❌", {
        style: {
          background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
          color: "#fff",
        },
      });
    }
  } catch (err: any) {
    toast.error(err.response?.data?.message || "Error verifying OTP", {
      style: {
        background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
        color: "#fff",
      },
    });
  } finally {
    setLoading(false);
  }
};
const handleVerifyOtp = async () => {
  try {
    setLoading(true);
    const res = await axios.post("http://localhost:3000/api/auth/verify-otp", {
      email,
      otp,
    });

    if (res.data.success) {
      
      toast.success("OTP Verified 🎉", {
        style: {
          background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
          color: "#fff",
        },
      });

      setShowOtpModal(false);
      setShowResetModal(true);
    } else {
      toast.error("Invalid OTP ❌", {
        style: {
          background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
          color: "#fff",
        },
      });
    }
  } catch (err: any) {
    toast.error(err.response?.data?.message || "Error verifying OTP", {
      style: {
        background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
        color: "#fff",
      },
    });
  } finally {
    setLoading(false);
  }
};

  // 🔹 RESET PASSWORD
  const handleResetPassword = () => {
    if (password !== confirmPassword) {
      toast.error("Passwords do not match ❌", {
        style: {
          background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
          color: "#fff",
        },
      });
      return;
    }

    axios.post("http://localhost:3000/api/auth/reset-password", { email, password })
      .then(() => {
        toast.success("Password Updated ✅", {
          style: {
            background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
            color: "#fff",
          },
        });
        setShowResetModal(false);
      })
      .catch(() => {
        toast.error("Something went wrong ❌", {
          style: {
            background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
            color: "#fff",
          },
        });
      });
  };
//   const handleVerifyForgetOtp = () => {
//   axios.post("/auth/verify-otp-forgetpass", { email, otp })
//     .then(() => {
//       toast.success("OTP Verified 🎉", {
//         style: {
//           background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
//           color: "#fff",
//         },
//       });
//       setShowOtpModal(false);
//       setShowResetModal(true);
//     })
//     .catch(() => {
//       toast.error("Invalid OTP ❌", {
//         style: {
//           background: "linear-gradient(to right, rgb(239 7 249), rgb(0 58 255))",
//           color: "#fff",
//         },
//       });
//     });
// };

  return (
    <div style={styles.backSideCol}>
    <div style={isDesktop ? styles.desktopPage : styles.mobilePage}>
      <Container fluid style={styles.container}>
        <Row style={styles.row}>
          {/* Left Section (Desktop only) */}
          {isDesktop && (
            <Col md={6} style={styles.leftSection}>
              <h1 style={styles.heading}>Welcome Back</h1>
              <p style={styles.subtitle}>
                This is where your success story moves forward. Your path starts here.
              </p>
            </Col>
          )}

          {/* Right Section (Form) */}
          <Col xs={12} md={4} style={styles.formWrapper}>
            {!isDesktop && (
              <>
                <h1 style={{ ...styles.heading, fontSize: "1.75rem", textAlign: "center" }}>
                  Welcome Back
                </h1>
                <p style={{ ...styles.subtitle, textAlign: "center" }}>
                  This is where your success story moves forward. Your path starts here.
                </p>
              </>
            )}

            <Form onSubmit={handleSubmit} style={styles.form}>
              <Form.Group style={styles.formGroup} controlId="email">
                <Form.Control type="email" name="email" placeholder="Enter email" required style={styles.input}/>
              </Form.Group>

              <Form.Group style={styles.formGroup} controlId="password">
                <Form.Control type="password" name="password" placeholder="Password" required style={styles.input}/>
              </Form.Group>

              <div style={styles.optionsRow}>
                {error && <Button variant="link" style={styles.forgotBtn} onClick={()=>setShowEmailModal(true)}>Forgot password?</Button>}
              </div>

              <Button type="submit" style={styles.loginBtn}>Log In</Button>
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

            <p style={styles.signupText}>
              Don’t have an account?{" "}
              <Link href="/frontend/auth/signup" style={styles.signupLink}>
                Sign Up
              </Link>
            </p>
          </Col>
        </Row>
      </Container>
      
    </div>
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
                onClick={handleSendOtp}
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
    <Modal
            show={showOtpModalLogin}
            onHide={() => setShowOtpModalLogin(false)}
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
                onClick={() => setShowOtpModalLogin(false)}
                style={styles.cancelBtn}
                >
                Cancel
                </Button>
                <Button
                onClick={handleSendOtpLogin}
                style={styles.resendBtn}
                disabled={loading}
                >
                {loading ? "Resending..." : "Resend OTP"}
                </Button>
            </div>
    
            {/* Full width verify */}
            <Modal.Footer style={styles.otpFooter}>
                <Button
                onClick={handleVerifyOtpLogin}
                style={styles.verifyBtn}
                disabled={loading}
                >
                {loading ? "Verifying..." : "Verify"}
                </Button>
            </Modal.Footer>
    </Modal>
    <Modal show={showEmailModal} onHide={() => setShowEmailModal(false)} centered>
        <Modal.Header style={styles.otpHeader}>
            <Modal.Title style={styles.otpTitle}>Forgot Password</Modal.Title>
        </Modal.Header>
        <Modal.Body style={styles.otpBody}>
            <Form.Group>
            <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.otpInput}
            />
            </Form.Group>
        </Modal.Body>
        <Modal.Footer style={styles.otpFooter}>
            <Button onClick={() => setShowEmailModal(false)} style={styles.cancelBtn}>Back</Button>
            <Button onClick={handleSendOtp} style={styles.verifyBtn}>Next</Button>
        </Modal.Footer>
    </Modal>
{/* 
    <Modal show={showOtpModal} onHide={() => setShowOtpModal(false)} centered>
        <Modal.Header style={styles.otpHeader}>
            <Modal.Title style={styles.otpTitle}>Verify OTP</Modal.Title>
        </Modal.Header>
        <Modal.Body style={styles.otpBody}>
            <Form.Control
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={styles.otpInput}
            maxLength={6}
            />
        </Modal.Body>
        <Modal.Footer style={styles.otpFooter}>
            <Button onClick={() => { setShowOtpModal(false); setShowEmailModal(true); }} style={styles.cancelBtn}>Back</Button>
            <Button onClick={handleVerifyOtp} style={styles.verifyBtn}>Next</Button>
        </Modal.Footer>
    </Modal> */}

    <Modal show={showResetModal} onHide={() => setShowResetModal(false)} centered>
        <Modal.Header style={styles.otpHeader}>
            <Modal.Title style={styles.otpTitle}>Reset Password</Modal.Title>
        </Modal.Header>
        <Modal.Body style={styles.otpBody}>
            <Form.Control
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ ...styles.otpInput, marginBottom: "1rem" }}
            />
            <Form.Control
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={styles.otpInput}
            />
        </Modal.Body>
        <Modal.Footer style={styles.otpFooter}>
            <Button onClick={() => { setShowResetModal(false); setShowOtpModal(true); }} style={styles.cancelBtn}>Back</Button>
            <Button onClick={handleResetPassword} style={styles.verifyBtn}>Change Password</Button>
        </Modal.Footer>
    </Modal>

    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  // Layout backgrounds
  backSideCol: {
    backgroundColor: "#abb7ea",
    height: "100vh",
  },
  mobilePage: {
    background: "url('/images/bg-login-mobile.svg') no-repeat center center / cover",
    height: "100vh",
    width: "100%",
    margin: 0,
    padding: 0,
  },
  desktopPage: {
    background: "url('/images/bg-login-desktop.svg') no-repeat center center / cover",
    height: "100vh",
    width: "100%",
    margin: 0,
    padding: 0,
  },
  container: {
    display: "flex",
    alignItems: "center",
    height: "100%",
  },
  row: {
    width: "100%",
  },

  // Left section (text)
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
  subtitle: {
    marginTop: "1rem",
    fontWeight: "500",
    color: "#333",
  },

  // Form wrapper with glass effect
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
    justifyContent: "top",
    marginTop: "-2rem",
  },

  // Form + inputs
  form: {
    marginTop: "1rem",
  },
  formGroup: {
    marginBottom: "1rem",
  },
  input: {
    background: "rgba(255,255,255,0.25)",
    border: "1px solid rgba(255,255,255,0.3)",
    color: "#000",
    borderRadius: "8px",
    padding: "0.75rem",
  },

  optionsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1rem",
  },
  forgotBtn: {
    padding: 0,
    color: "#0d6efd",
    fontSize: "0.9rem",
    textDecoration: "underline",
  },

  // Buttons
  loginBtn: {
    width: "100%",
    background: "linear-gradient(to right, rgb(162 26 168), rgb(113 34 255))",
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

  // Divider
  divider: {
    textAlign: "center",
    margin: "1rem 0",
    color: "#6c757d",
  },

  // Signup link
  signupText: {
    textAlign: "center",
    marginTop: "1rem",
    fontSize: "0.9rem",
    color: "#333",
  },
  signupLink: {
    fontWeight: "bold",
    background: "linear-gradient(to right, rgb(162,26,168), rgb(113,34,255))",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textDecoration: "none",
  },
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