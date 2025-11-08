"use client";

import { useState, useEffect } from "react";
import { Upload, Plus } from "lucide-react";
import LiveLeads from "./checkleads/LiveLeads";
import UploadedLeads from "./checkleads/UploadedLeads";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import axios from "axios";
import Cookies from "js-cookie";
import "bootstrap/dist/css/bootstrap.min.css";
import FoldLoader from "@/components/ui/FoldLoader"; // ✅ loader import

export default function LeadsPage() {
  const [activeTab, setActiveTab] = useState<"live" | "uploaded">("live");
  const [searchOpen, setSearchOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [leadData, setLeadData] = useState({
    name: "",
    email: "",
    mobile: "",
    notes: "",
  });

  // 🎨 Detect theme dynamically
  useEffect(() => {
    const checkTheme = () => setIsDark(document.body.classList.contains("dark"));
    checkTheme();
    window.addEventListener("themeChange", checkTheme);
    return () => window.removeEventListener("themeChange", checkTheme);
  }, []);

  // 🎨 Theme Styles
  const themeStyles = isDark
    ? {
        pageBg: "linear-gradient(135deg, #0a0f1a, #111827)",
        bgGlass: "rgba(20,25,35,0.6)",
        modalBg: "rgba(15,20,30,0.9)",
        border: "1px solid rgba(0,200,255,0.25)",
        text: "#e0f7ff",
        tabActive: "linear-gradient(90deg, #00b4ff, #007bff)",
        tabInactive: "rgba(255,255,255,0.05)",
        shadow: "0 0 25px rgba(0,200,255,0.3)",
        accent: "#00b4ff",
      }
    : {
        pageBg: "linear-gradient(135deg, #f9fafc, #dbeafe)",
        bgGlass: "rgba(255,255,255,0.9)",
        modalBg: "rgba(255,255,255,0.97)",
        border: "1px solid rgba(0,0,0,0.08)",
        text: "#0a2540",
        tabActive: "linear-gradient(90deg, #00c6ff, #0072ff)",
        tabInactive: "rgba(255,255,255,0.85)",
        shadow: "0 0 15px rgba(0,180,255,0.25)",
        accent: "#0072ff",
      };

  // 📂 Upload File
  const handleUpload = async () => {
    if (!uploadFile) return alert("Please select a file!");
    const userEmail = Cookies.get("user_email");
    if (!userEmail) return alert("User email not found!");

    const formData = new FormData();
    formData.append("file", uploadFile);
    formData.append("email", userEmail);

    try {
      setIsUploading(true);
      setIsLoading(true);
      const res = await axios.post(
        "http://localhost:3000/api/user/leads/addleads",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      if (res.data.success) {
        alert("Upload Success ✅");
        setShowUpload(false);
        setUploadFile(null);
      } else alert(res.data.error || "Upload Failed ❌");
    } catch (err) {
      console.error(err);
      alert("Upload Failed ❌");
    } finally {
      setIsUploading(false);
      setIsLoading(false);
    }
  };

  // ➕ Add Lead
  const handleAddLead = async () => {
    const payload = {
      type: "manual",
      email: Cookies.get("user_email") || "",
      manualData: {
        name: leadData.name,
        email: leadData.email,
        phone: leadData.mobile,
        notes: leadData.notes,
      },
    };
    try {
      setIsLoading(true);
      await axios.post("http://localhost:3000/api/user/leads/addleads", payload);
      alert("Lead Added ✅");
      setShowAdd(false);
      setLeadData({ name: "", email: "", mobile: "", notes: "" });
    } catch {
      alert("Failed to Add Lead ❌");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        ...styles.container,
        color: themeStyles.text,
        background: themeStyles.pageBg,
        transition: "background 0.5s ease",
      }}
    >
      {/* 🌀 Loader Overlay */}
      {isLoading && (
        <div style={styles.loaderOverlay}>
          <FoldLoader />
        </div>
      )}

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          .top-bar { flex-direction: column; align-items: stretch; gap: 12px; }
          .actions { justify-content: flex-start; flex-wrap: wrap; gap: 12px; }
          .actions button, .actions div { flex: 1; justify-content: center; }
        }
      `}</style>

      {/* 🔹 Top Section */}
      <div style={styles.topBar} className="top-bar">
        {/* Tabs */}
        <div style={styles.tabs}>
          {["live", "uploaded"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as "live" | "uploaded")}
              style={{
                ...styles.tabButton,
                background:
                  activeTab === tab
                    ? themeStyles.tabActive
                    : themeStyles.tabInactive,
                color: activeTab === tab ? "#fff" : themeStyles.text,
                boxShadow: activeTab === tab ? themeStyles.shadow : "none",
                border:
                  activeTab === tab
                    ? "1px solid rgba(0,200,255,0.4)"
                    : themeStyles.border,
              }}
            >
              {tab === "live" ? "📡 Live Leads" : "📥 Uploaded Leads"}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div style={styles.actions} className="actions">
          {/* Search */}
          <div
            style={{
              ...styles.searchBox,
              width: searchOpen ? "240px" : "40px",
              padding: searchOpen ? "0 10px" : "0",
              justifyContent: searchOpen ? "flex-start" : "center",
              background: themeStyles.bgGlass,
              border: themeStyles.border,
              boxShadow: themeStyles.shadow,
            }}
            onMouseEnter={() => setSearchOpen(true)}
            onMouseLeave={() => setSearchOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              style={styles.searchIcon}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
              />
            </svg>
            {searchOpen && (
              <input
                type="text"
                placeholder="Search leads..."
                style={{
                  ...styles.searchInput,
                  color: themeStyles.text,
                }}
              />
            )}
          </div>

          {/* Upload Button */}
          <button
            style={{ ...styles.actionBtn, color: themeStyles.accent }}
            onClick={() => setShowUpload(true)}
          >
            <Upload size={18} /> Upload Leads
          </button>

          {/* Add Button */}
          <button
            style={{ ...styles.actionBtn, color: themeStyles.accent }}
            onClick={() => setShowAdd(true)}
          >
            <Plus size={18} /> Add Lead
          </button>
        </div>
      </div>

      {/* 🔹 Main Content */}
      <div
        style={{
          ...styles.contentBox,
          background: themeStyles.bgGlass,
          border: themeStyles.border,
          boxShadow: themeStyles.shadow,
        }}
      >
        {activeTab === "live" ? <LiveLeads /> : <UploadedLeads />}
      </div>

      {/* 🔹 Upload Modal */}
      <Modal show={showUpload} onHide={() => setShowUpload(false)} centered>
        <div
          style={{
            background: themeStyles.modalBg,
            color: themeStyles.text,
            borderRadius: "12px",
          }}
        >
          <Modal.Header
            closeButton
            style={{
              background: themeStyles.tabActive,
              borderBottom: themeStyles.border,
            }}
          >
            <Modal.Title style={{ color: "#fff" }}>
              Upload Leads File
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group>
              <Form.Label style={{ color: themeStyles.text }}>
                Select Excel File
              </Form.Label>
              <Form.Control
                type="file"
                accept=".xls,.xlsx"
                onChange={(e) =>
                  setUploadFile(e.target.files ? e.target.files[0] : null)
                }
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowUpload(false)}>
              Cancel
            </Button>
            <Button
              style={{
                background: themeStyles.tabActive,
                border: "none",
                color: "#fff",
              }}
              onClick={handleUpload}
              disabled={isUploading}
            >
              {isUploading ? "Uploading..." : "Upload"}
            </Button>
          </Modal.Footer>
        </div>
      </Modal>

      {/* 🔹 Add Lead Modal */}
      <Modal show={showAdd} onHide={() => setShowAdd(false)} centered>
        <div
          style={{
            background: themeStyles.modalBg,
            color: themeStyles.text,
            borderRadius: "12px",
          }}
        >
          <Modal.Header
            closeButton
            style={{
              background: themeStyles.tabActive,
              borderBottom: themeStyles.border,
            }}
          >
            <Modal.Title style={{ color: "#fff" }}>Add New Lead</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              {["name", "email", "mobile", "notes"].map((field) => (
                <Form.Group key={field} className="mb-3">
                  <Form.Label
                    style={{
                      color: themeStyles.text,
                      textTransform: "capitalize",
                    }}
                  >
                    {field}
                  </Form.Label>
                  <Form.Control
                    as={field === "notes" ? "textarea" : "input"}
                    type={field === "email" ? "email" : "text"}
                    rows={field === "notes" ? 2 : undefined}
                    value={(leadData as any)[field]}
                    onChange={(e) =>
                      setLeadData({ ...leadData, [field]: e.target.value })
                    }
                    style={{
                      background: isDark
                        ? "rgba(30,40,50,0.7)"
                        : "rgba(255,255,255,0.9)",
                      color: themeStyles.text,
                      border: themeStyles.border,
                    }}
                  />
                </Form.Group>
              ))}
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowAdd(false)}>
              Cancel
            </Button>
            <Button
              style={{
                background: themeStyles.tabActive,
                border: "none",
                color: "#fff",
              }}
              onClick={handleAddLead}
            >
              Save Lead
            </Button>
          </Modal.Footer>
        </div>
      </Modal>
    </div>
  );
}

/* 🎨 Styles */
const styles: { [key: string]: React.CSSProperties } = {
  container: { padding: "5rem", minHeight: "100vh", position: "relative" },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  tabs: { display: "flex", gap: "8px" },
  tabButton: {
    padding: "8px 16px",
    borderRadius: "8px",
    fontWeight: 500,
    transition: "all 0.3s ease",
    cursor: "pointer",
    border: "none",
  },
  actions: { display: "flex", alignItems: "center", gap: "16px" },
  searchBox: {
    display: "flex",
    alignItems: "center",
    borderRadius: "9999px",
    overflow: "hidden",
    transition: "all 0.5s ease-in-out",
  },
  searchIcon: { height: "20px", width: "20px", color: "#9ca3af" },
  searchInput: {
    marginLeft: "8px",
    background: "transparent",
    outline: "none",
    width: "100%",
    fontSize: "14px",
    border: "none",
  },
  actionBtn: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    background: "transparent",
    border: "none",
  },
  contentBox: {
    borderRadius: "16px",
    padding: "16px",
    transition: "0.3s ease",
  },
  loaderOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
    backdropFilter: "blur(5px)",
  },
};
