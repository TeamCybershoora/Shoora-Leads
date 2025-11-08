"use client";
import { useEffect, useState, ChangeEvent } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Badge,
  Button,
  Modal,
  Form,
  Image,
  Nav,
  Tabs,
  Tab,
} from "react-bootstrap";
import axios from "axios";
import Cookies from "js-cookie";

// ================== 🌀 Folding Loader Component ==================
const FoldingLoader = ({ text = "Loading..." }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkTheme = () => setIsDark(document.body.classList.contains("dark"));
    checkTheme();
    window.addEventListener("themeChange", checkTheme);
    return () => window.removeEventListener("themeChange", checkTheme);
  }, []);

  const themeStyles = isDark
    ? {
        bg: "rgba(15,15,20,0.9)",
        text: "#f9fafb",
        gradient: "linear-gradient(90deg, #00eaff, #00b2ff)",
        glow: "0 0 18px rgba(0,234,255,0.25)",
      }
    : {
        bg: "rgba(255,255,255,0.9)",
        text: "#111827",
        gradient: "linear-gradient(90deg, #009dff, #00b2ff)",
        glow: "0 0 25px rgba(0,100,255,0.2)",
      };

  return (
    <>
      <style>{`
        .folding-loader-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100vh;
          width: 100%;
          background: ${themeStyles.bg};
          backdrop-filter: blur(10px);
          transition: background 0.3s ease;
        }
        .folding-cube {
          width: 60px;
          height: 60px;
          position: relative;
          transform: rotateZ(45deg);
        }
        .cube {
          float: left;
          width: 50%;
          height: 50%;
          position: relative;
          transform: scale(1.1);
        }
        .cube:before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: ${themeStyles.gradient};
          animation: foldCube 2.4s infinite linear both;
          transform-origin: 100% 100%;
          border-radius: 8px;
          box-shadow: ${themeStyles.glow};
        }
        .cube2 { transform: scale(1.1) rotateZ(90deg); }
        .cube3 { transform: scale(1.1) rotateZ(180deg); }
        .cube4 { transform: scale(1.1) rotateZ(270deg); }
        .cube2:before { animation-delay: 0.3s; }
        .cube3:before { animation-delay: 0.6s; }
        .cube4:before { animation-delay: 0.9s; }
        @keyframes foldCube {
          0%, 10% { transform: perspective(140px) rotateX(-180deg); opacity: 0; }
          25%, 75% { transform: perspective(140px) rotateX(0deg); opacity: 1; }
          90%, 100% { transform: perspective(140px) rotateY(180deg); opacity: 0; }
        }
        .loader-text {
          margin-top: 1.2rem;
          font-size: 1.1rem;
          font-weight: 500;
          color: ${themeStyles.text};
          letter-spacing: 0.5px;
        }
      `}</style>

      <div className="folding-loader-container">
        <div className="folding-cube">
          <div className="cube cube1"></div>
          <div className="cube cube2"></div>
          <div className="cube cube3"></div>
          <div className="cube cube4"></div>
        </div>
        <p className="loader-text">{text}</p>
      </div>
    </>
  );
};

// ================== 🪙 Cashout Page ==================
interface Lead {
  name: string;
  phone: string;
  email: string;
  price: number;
}
interface CashoutRequest {
  date: string;
  amount: number;
  method: "upi" | "qr" | "stripe";
  status: "pending" | "approved" | "rejected";
}

export default function CashoutOverviewWithDetails() {
  const [loading, setLoading] = useState(true);
  const [successLeads, setSuccessLeads] = useState<Lead[]>([]);
  const [cashoutRequests, setCashoutRequests] = useState<CashoutRequest[]>([]);
  const [showCashout, setShowCashout] = useState(false);
  const [method, setMethod] = useState<"upi" | "qr" | "stripe">("upi");
  const [upiId, setUpiId] = useState("");
  const [qrFile, setQrFile] = useState<File | null>(null);
  const [qrPreview, setQrPreview] = useState<string | null>(null);
  const [qrUploadedUrl, setQrUploadedUrl] = useState<string | null>(null);
  const [amount, setAmount] = useState<number | "">("");
  const [submitting, setSubmitting] = useState(false);
  const [savedQr, setSavedQr] = useState("");
  const [savedUpi, setSavedUpi] = useState("");
  const [amountPaid, setAmountPaid] = useState(0);
  const [topPopup, setTopPopup] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [activeTab, setActiveTab] = useState<"leads" | "cashout">("leads");

  // 🎨 Theme
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const checkTheme = () => setIsDark(document.body.classList.contains("dark"));
    checkTheme();
    window.addEventListener("themeChange", checkTheme);
    return () => window.removeEventListener("themeChange", checkTheme);
  }, []);

  const themeStyles = isDark
    ? {
        cardBg: "rgba(30,30,40,0.8)",
        text: "#f9fafb",
        border: "1px solid rgba(255,255,255,0.1)",
        tableHead: "#1e293b",
      }
    : {
        cardBg: "rgba(255,255,255,0.9)",
        text: "#111827",
        border: "1px solid rgba(0,0,0,0.08)",
        tableHead: "#e5e7eb",
      };

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const user_email = Cookies.get("user_email") || "";
        const resLeads = await axios.get(`/api/user/leads/checkleads/liveleads?email=${user_email}`);
        const latest = resLeads.data.latestLeadResult;
        const reversedSuccess = (latest?.success || []).slice().reverse();
        setSuccessLeads(reversedSuccess);
        setAmountPaid(resLeads.data.amountPaid || 0);

        const resCashout = await axios.get(`/api/user/cashout/getcashout?email=${user_email}`);
        setCashoutRequests(resCashout.data.requests || []);
        setSavedQr(resCashout.data.qrLink || "");
        setSavedUpi(resCashout.data.upiId || "");
      } catch (err) {
        console.error(err);
        showTopPopup("error", "Failed to fetch data.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const availableForCashout = Number(
    Number(successLeads.reduce((sum, lead) => sum + ((lead.price || 0) * 0.05), 0).toFixed(2)) - amountPaid
  );

  const showTopPopup = (type: "success" | "error", text: string) => {
    setTopPopup({ type, text });
    setTimeout(() => setTopPopup(null), 3000);
  };

  const handleQrSave = async (file: File | null) => {
    if (!file) return;
    try {
      const user_email = Cookies.get("user_email") || "";
      const form = new FormData();
      form.append("qr", file);
      const res = await axios.post(`/api/user/cashout/uploadqr?email=${encodeURIComponent(user_email)}`, form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res?.data?.url) {
        setQrUploadedUrl(res.data.url);
        showTopPopup("success", "QR uploaded");
      } else showTopPopup("error", "Upload failed.");
    } catch {
      showTopPopup("error", "QR upload failed.");
    }
  };

  const handleSaveUpi = async (upi: string) => {
    try {
      const user_email = Cookies.get("user_email") || "";
      if (!upi) return showTopPopup("error", "UPI ID cannot be empty.");
      const res = await axios.post("/api/user/cashout/saveupi", { email: user_email, upiId: upi.trim() });
      if (res?.data?.success) {
        setSavedUpi(upi);
        showTopPopup("success", "UPI ID saved successfully");
      } else showTopPopup("error", res?.data?.error || "Failed to save UPI ID");
    } catch {
      showTopPopup("error", "Failed to save UPI ID");
    }
  };

  const validateCashout = () => {
    if (availableForCashout <= 0) return showTopPopup("error", "Nothing available to withdraw."), false;
    if (!amount || Number(amount) <= 0) return showTopPopup("error", "Enter valid amount."), false;
    if (Number(amount) > availableForCashout)
      return showTopPopup("error", `Amount cannot exceed ₹${availableForCashout}`), false;
    return true;
  };

  const closeCashout = () => {
    setShowCashout(false);
  };
  
  const submitCashoutRequest = async () => {
    if (!validateCashout()) return;
    try {
      setSubmitting(true);
      const user_email = Cookies.get("user_email") || "";
      const res = await axios.post("/api/user/cashout/cashoutrequest", {
        email: user_email,
        amount: Number(amount),
        method,
      });
      if (res.data.success) {
        showTopPopup("success", `Cashout request for ₹${amount} submitted.`);
        setShowCashout(false);
      } else showTopPopup("error", res.data.message || "Request failed.");
    } catch {
      showTopPopup("error", "Failed to submit request.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <FoldingLoader text="Loading Cashout Data..." />;

  return (
    <Container style={{ marginTop: 20, color: themeStyles.text }}>
      {/* 🔝 Top Popup */}
      {topPopup && (
        <div
          style={{
            position: "fixed",
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1050,
            minWidth: 280,
            boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
            borderRadius: 8,
            padding: "10px 16px",
            background: topPopup.type === "success" ? "#e6ffed" : "#ffecec",
            color: topPopup.type === "success" ? "#0a7a3a" : "#8a1f1f",
            textAlign: "center",
            fontWeight: 600,
          }}
        >
          {topPopup.text}
        </div>
      )}

      {/* Overview */}
      <Row className="mb-3">
        <Col>
          <h3 className="d-flex justify-content-between align-items-center">
            <span style={{color:"rgb(0, 114, 255)" , marginTop:"5rem"}}>💰 Cashout Overview</span>
            <Button
              onClick={() => setShowCashout(true)}
              style={{
                background: "linear-gradient(90deg, #00b3ff, #009dff)",
                border: "none",
                boxShadow: "0 0 15px rgba(0,155,255,0.3)",
              }}
            >
              Request Cashout
            </Button>
          </h3>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Card style={{ background: themeStyles.cardBg, border: themeStyles.border, color: themeStyles.text}} className="p-3 text-center">
            <h6>Total Successful Leads</h6>
            <h2 style={{color:"rgb(0, 114, 255)"}}>{successLeads.length}</h2>
            <small>We want you got lots off</small>
          </Card>
        </Col>
        <Col md={6}>
          <Card style={{ background: themeStyles.cardBg, border: themeStyles.border, color: themeStyles.text}} className="p-3 text-center">
            <h6>Your Amount</h6>
            <h2 style={{color:"rgb(0, 114, 255)"}}>₹{availableForCashout}</h2>
            <small >Automatically computed</small>
          </Card>
        </Col>
      </Row>

      {/* Tabs */}
      <Card style={{ background: themeStyles.cardBg, border: themeStyles.border }}>
        <Card.Body style={{ padding: 0 }}>
          <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k as any)} className="mb-3">
            <Tab
              eventKey="leads"
              title={<span style={{ fontWeight: "bold", color: "#00b3ff" }}>📡 Success Leads</span>}
            >
              <Table hover responsive className="mb-0 text-center">
                <thead style={{ background: themeStyles.tableHead }}>
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Price</th>
                    <th>5% Share</th>
                  </tr>
                </thead>
                <tbody>
                  {successLeads.length ? (
                    successLeads.map((lead, i) => (
                      <tr key={i}>
                        <td>{lead.name}</td>
                        <td>{lead.phone}</td>
                        <td>{lead.email}</td>
                        <td>
                          <Badge bg="success">₹{lead.price}</Badge>
                        </td>
                        <td>
                          <Badge bg="secondary">₹{(lead.price * 0.05).toFixed(2)}</Badge>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5}>No successful leads yet</td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Tab>

            <Tab
              eventKey="cashout"
              title={<span style={{ fontWeight: "bold", color: "#00eaff" }}>💰 Cashout Details</span>}
            >
              <Table hover responsive className="mb-0 text-center">
                <thead style={{ background: themeStyles.tableHead }}>
                  <tr>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {cashoutRequests.length ? (
                    cashoutRequests.map((req, i) => (
                      <tr key={i}>
                        <td>{new Date(req.date).toLocaleDateString()}</td>
                        <td>₹{req.amount}</td>
                        <td>{req.method.toUpperCase()}</td>
                        <td>
                          <Badge
                            bg={
                              req.status === "approved"
                                ? "success"
                                : req.status === "pending"
                                ? "warning"
                                : "danger"
                            }
                          >
                            {req.status.toUpperCase()}
                          </Badge>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5}>No cashout requests yet</td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Tab>
          </Tabs>
        </Card.Body>
      </Card>
<Modal show={showCashout} onHide={closeCashout} centered>
  <Modal.Header
    closeButton
    style={{
      backgroundColor: isDark
        ? "rgba(15, 25, 40, 0.9)"
        : "rgba(230, 245, 255, 0.9)",
      borderBottom: "1px solid rgba(70, 130, 180, 0.4)",
      color: isDark ? "#e0f0ff" : "#0a2540",
    }}
  >
    <Modal.Title>Request Cashout</Modal.Title>
  </Modal.Header>

  <Modal.Body
    style={{
      background: isDark
        ? "linear-gradient(145deg, #0f172a, #1e293b)"
        : "linear-gradient(145deg, #f0f8ff, #e6f2ff)",
      color: isDark ? "#dbeafe" : "#0a2540",
      borderRadius: 8,
    }}
  >
    <p style={{ fontWeight: 500 }}>
      <strong>Your Amount:</strong> ₹{availableForCashout}. Enter amount ≤ this.
    </p>

    <Nav
      variant="tabs"
      activeKey={method}
      onSelect={(k) => setMethod(k as any)}
      className="mb-3"
      style={{
        borderBottom: isDark ? "1px solid #334155" : "1px solid #cbd5e1",
      }}
    >
      <Nav.Item>
        <Nav.Link
          eventKey="upi"
          style={{
            color: method === "upi" ? "#3b82f6" : isDark ? "#cbd5e1" : "#475569",
            fontWeight: method === "upi" ? 700 : 500,
          }}
        >
          💳 UPI
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link
          eventKey="qr"
          style={{
            color: method === "qr" ? "#3b82f6" : isDark ? "#cbd5e1" : "#475569",
            fontWeight: method === "qr" ? 700 : 500,
          }}
        >
          🖼️ QR / Scanner
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link
          eventKey="stripe"
          disabled
          style={{ color: "#94a3b8", fontWeight: 500 }}
        >
          💠 Stripe (Soon)
        </Nav.Link>
      </Nav.Item>
    </Nav>

    {/* ======== UPI SECTION ======== */}
    {method === "upi" && (
      <Form.Group className="mb-3">
        <Form.Label style={{ fontWeight: 600 }}>UPI ID</Form.Label>
        <Form.Control
          placeholder="example@bank or mobile@upi"
          value={upiId || savedUpi}
          onChange={(e) => setUpiId(e.target.value)}
          style={{
            backgroundColor: isDark ? "#1e293b" : "#fff",
            borderColor: "#3b82f6",
            color: isDark ? "#f1f5f9" : "#0f172a",
          }}
        />
        <div className="mt-2">
          {upiId && upiId !== savedUpi && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleSaveUpi(upiId)}
              style={{
                background: "linear-gradient(90deg, #3b82f6, #2563eb)",
                border: "none",
              }}
            >
              💾 Save UPI ID
            </Button>
          )}
        </div>
        <Form.Text className="text-muted">
          We’ll use this UPI ID to transfer your amount.
        </Form.Text>
      </Form.Group>
    )}

    {/* ======== QR SECTION ======== */}
    {method === "qr" && (
      <>
        <Form.Group className="mb-3">
          <Form.Label style={{ fontWeight: 600 }}>
            Upload QR / Scanner Image
          </Form.Label>
          <Form.Control
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.currentTarget.files?.[0] ?? null;
              setQrFile(file);
              if (file) setQrPreview(URL.createObjectURL(file));
            }}
            style={{
              backgroundColor: isDark ? "#1e293b" : "#fff",
              borderColor: "#3b82f6",
              color: isDark ? "#f1f5f9" : "#0f172a",
            }}
          />
        </Form.Group>

        {(qrPreview || savedQr) && (
          <div className="mb-3 text-center">
            <Image
              src={qrPreview || savedQr}
              alt="QR"
              thumbnail
              style={{
                maxHeight: 200,
                borderRadius: 8,
                border: `2px solid ${isDark ? "#3b82f6" : "#60a5fa"}`,
              }}
            />
            <div className="mt-2">
              {(qrFile || !savedQr) && (
                <Button
                  variant="primary"
                  onClick={() => handleQrSave(qrFile)}
                  style={{
                    background: "linear-gradient(90deg, #3b82f6, #2563eb)",
                    border: "none",
                  }}
                >
                  📤 Save QR
                </Button>
              )}
            </div>
          </div>
        )}
      </>
    )}

    {/* ======== AMOUNT SECTION ======== */}
    <Form.Group className="mb-3">
      <Form.Label style={{ fontWeight: 600 }}>Amount (₹)</Form.Label>
      <Form.Control
        type="number"
        min={0}
        step="0.01"
        value={amount as any}
        onChange={(e) =>
          setAmount(e.target.value === "" ? "" : Number(e.target.value))
        }
        placeholder={`Enter amount up to ₹${availableForCashout}`}
        style={{
          backgroundColor: isDark ? "#1e293b" : "#fff",
          borderColor: "#3b82f6",
          color: isDark ? "#f1f5f9" : "#0f172a",
        }}
      />
    </Form.Group>

    <div style={{ fontSize: 13, color: isDark ? "#94a3b8" : "#475569" }}>
      💡 Note: We show <strong>"Your Amount"</strong> so it feels more natural.
      Stripe option visible but disabled for now.
    </div>
  </Modal.Body>

  <Modal.Footer
    style={{
      background: isDark
        ? "rgba(15, 23, 42, 0.95)"
        : "rgba(245, 249, 255, 0.95)",
      borderTop: "1px solid rgba(59, 130, 246, 0.3)",
    }}
  >
    <Button
      variant="secondary"
      onClick={closeCashout}
      disabled={submitting}
      style={{
        background: isDark ? "#334155" : "#e2e8f0",
        border: "none",
        color: isDark ? "#fff" : "#1e293b",
      }}
    >
      Cancel
    </Button>
    <Button
      variant="primary"
      onClick={submitCashoutRequest}
      disabled={submitting}
      style={{
        background: "linear-gradient(90deg, #3b82f6, #2563eb)",
        border: "none",
      }}
    >
      {submitting ? "Submitting..." : "Submit Request"}
    </Button>
  </Modal.Footer>
</Modal>


    </Container>
  );
}
