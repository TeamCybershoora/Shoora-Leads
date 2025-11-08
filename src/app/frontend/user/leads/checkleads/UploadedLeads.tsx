"use client";

import { useEffect, useState } from "react";
import { Table, Button, Modal } from "react-bootstrap";
import axios from "axios";
import Cookies from "js-cookie";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import * as XLSX from "xlsx";
import FoldingLoader from "@/components/ui/FoldLoader"; // 🔹 loader component

export default function UploadedLeads() {
  const [uploadedLeads, setUploadedLeads] = useState<any[]>([]);
  const [manualLeads, setManualLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"uploaded" | "manual">("uploaded");
  const [showModal, setShowModal] = useState(false);
  const [excelData, setExcelData] = useState<any[]>([]);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // 🌗 Theme handling
  useEffect(() => {
    const savedTheme = Cookies.get("theme") as "light" | "dark";
    if (savedTheme) setTheme(savedTheme);

    const handleThemeChange = () => {
      const current = Cookies.get("theme") as "light" | "dark";
      setTheme(current || "light");
    };

    window.addEventListener("themeChange", handleThemeChange);
    return () => window.removeEventListener("themeChange", handleThemeChange);
  }, []);

  // 📂 Fetch leads
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const userEmail = Cookies.get("user_email");
        if (!userEmail) {
          setLoading(false);
          return;
        }

        const res = await axios.get(
          `/api/user/leads/checkleads/uploadedleads?email=${userEmail}`
        );

        if (res.data.success) {
          setUploadedLeads(res.data.uploadedLeads || []);
          setManualLeads(res.data.manualLeads || []);
        }
      } catch (error) {
        console.error("Error fetching leads:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  // 🧾 View Excel file
  const handleViewFile = async (url: string) => {
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const arrayBuffer = await blob.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });
      setExcelData(data);
      setShowModal(true);
    } catch (error) {
      console.error("Error reading Excel file:", error);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setExcelData([]);
  };

  // 🌈 Neon blue accent
  const neonAccent = "#00e0ff";
  const glow = "0 0 10px rgba(0, 224, 255, 0.6), 0 0 20px rgba(0, 149, 255, 0.4)";

  // 🎨 Theme-based styles (updated)
  const styles = {
    page: {
      background:
        theme === "dark"
          ? "radial-gradient(circle at top, #0b0b0b, #000)"
          : "radial-gradient(circle at top, #ffffff, #e8f5ff)",
      color: theme === "dark" ? "#f9f9f9" : "#000000",
      minHeight: "100vh",
      padding: "30px",
      transition: "background 0.4s ease, color 0.4s ease",
    },
    sectionCard: {
      background:
        theme === "dark"
          ? "linear-gradient(180deg, #151515, #0d0d0d)"
          : "linear-gradient(180deg, #ffffff, #f4f9ff)",
      border:
        theme === "dark"
          ? "1px solid rgba(255,255,255,0.05)"
          : "1px solid rgba(0,0,0,0.05)",
      boxShadow:
        theme === "dark"
          ? "0 0 10px rgba(0, 224, 255, 0.2)"
          : "0 0 12px rgba(0, 0, 0, 0.05)",
      borderRadius: "12px",
      padding: "20px",
      transition: "all 0.4s ease",
    },
    table: {
      background: theme === "dark" ? "#1a1a1a" : "#ffffff",
      color: theme === "dark" ? "#ffffff" : "#000000",
      borderRadius: "8px",
      overflow: "hidden",
      transition: "background 0.3s ease",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
      flexWrap: "wrap",
      gap: "10px",
    },
    neonButton: (active: boolean) => ({
      background: active ? neonAccent : "transparent",
      color: active ? "#000" : neonAccent,
      border: `1px solid ${neonAccent}`,
      boxShadow: active ? glow : "none",
      transition: "0.3s ease",
    }),
    loaderContainer: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background:
        theme === "dark"
          ? "radial-gradient(circle at center, #0a0a0a 60%, #000000)"
          : "radial-gradient(circle at center, #eaf9ff 60%, #ffffff)",
      transition: "background 0.4s ease",
    },
    modalBody: {
      background:
        theme === "dark"
          ? "linear-gradient(180deg, #111, #0a0a0a)"
          : "linear-gradient(180deg, #fff, #f9fcff)",
      color: theme === "dark" ? "#fff" : "#000",
      transition: "all 0.3s ease",
    },
  };

  // ⏳ Centered Loader
  if (loading) {
    return (
      <div style={styles.loaderContainer}>
        <FoldingLoader text="Fetching your leads..." />
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* 🔁 Toggle Header */}
      <div style={styles.header as React.CSSProperties}>
        <Button
          onClick={() => setView("uploaded")}
          style={styles.neonButton(view === "uploaded")}
          className="d-flex align-items-center gap-2"
        >
          <ArrowLeft size={18} /> Uploaded Leads
        </Button>

        <Button
          onClick={() => setView("manual")}
          style={styles.neonButton(view === "manual")}
          className="d-flex align-items-center gap-2"
        >
          Manual Leads <ArrowRight size={18} />
        </Button>
      </div>

      {/* 🔄 Animated Section */}
      <div style={{ position: "relative", minHeight: "250px" }}>
        <AnimatePresence mode="wait">
          {view === "uploaded" ? (
            <motion.div
              key="uploaded"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              style={styles.sectionCard}
            >
              <h4
                style={{
                  color: neonAccent,
                  marginBottom: "15px",
                  textShadow: glow,
                }}
              >
                📥 Uploaded Leads
              </h4>
              <div style={{ overflowX: "auto" }}>
                <Table striped bordered hover responsive style={styles.table}>
                  <thead>
                    <tr>
                      <th>File Name</th>
                      <th>View</th>
                      <th>File Size (KB)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {uploadedLeads.length > 0 ? (
                      uploadedLeads.map((file: any, i: number) => (
                        <tr key={i}>
                          <td>{file.fileName}</td>
                          <td className="text-center">
                            <Button
                              size="sm"
                              style={styles.neonButton(true)}
                              onClick={() => handleViewFile(file.fileUrl)}
                            >
                              View
                            </Button>
                          </td>
                          <td>{(file.fileSize / 1024).toFixed(2)}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3} className="text-center text-muted">
                          No uploaded leads found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="manual"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.4 }}
              style={styles.sectionCard}
            >
              <h4
                style={{
                  color: neonAccent,
                  marginBottom: "15px",
                  textShadow: glow,
                }}
              >
                🧾 Manual Leads
              </h4>
              <div style={{ overflowX: "auto" }}>
                <Table striped bordered hover responsive style={styles.table}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {manualLeads.length > 0 ? (
                      manualLeads.map((lead: any, i: number) => (
                        <tr key={i}>
                          <td>{lead.name}</td>
                          <td>{lead.email || "—"}</td>
                          <td>{lead.phone}</td>
                          <td>{lead.notes || "—"}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="text-center text-muted">
                          No manual leads found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 🪟 Modal for Excel Preview */}
      <Modal show={showModal} onHide={closeModal} size="xl" centered>
        <Modal.Header closeButton>
          <Modal.Title style={{ color: neonAccent, textShadow: glow }}>
            📊 Excel Data Preview
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={styles.modalBody}>
          {excelData.length > 0 ? (
            <Table striped bordered hover responsive style={styles.table}>
              <thead>
                <tr>
                  {excelData[0].map((header: string, index: number) => (
                    <th key={index}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {excelData.slice(1).map((row: any[], i: number) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>{cell || "—"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p className="text-center text-muted">
              Unable to display Excel data.
            </p>
          )}
        </Modal.Body>
        <Modal.Footer
          style={{
            background:
              theme === "dark"
                ? "#0d0d0d"
                : "linear-gradient(180deg, #fdfdfd, #f5faff)",
          }}
        >
          <Button
            variant="outline-light"
            style={styles.neonButton(true)}
            onClick={closeModal}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
