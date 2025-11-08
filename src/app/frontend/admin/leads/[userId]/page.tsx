"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Cookies from "js-cookie";
import { Table, Button, Spinner, Modal, Form } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";
import * as XLSX from "xlsx";
import { FaComments } from "react-icons/fa";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";

interface ManualLead {
  name: string;
  email?: string;
  phone: string;
  notes?: string;
  status: "pending" | "complete";
}

interface UploadedLead {
  fileName: string;
  fileUrl: string;
  fileSize: number;
  status: "pending" | "complete";
  _id?: string;
}

export default function ViewLeadsPage() {
  const params = useParams();
  const userId = params.userId;
  const adminEmail = Cookies.get("user_email");

  const [activeTab, setActiveTab] = useState<"uploaded" | "manual">("uploaded");
  const [uploadedLeads, setUploadedLeads] = useState<UploadedLead[]>([]);
  const [manualLeads, setManualLeads] = useState<ManualLead[]>([]);
  const [loading, setLoading] = useState(true);

  // Excel Modal State
  const [showModal, setShowModal] = useState(false);
  const [excelData, setExcelData] = useState<any[]>([]);
  const modalRef = useRef<HTMLDivElement>(null);
const [dragging, setDragging] = useState(false);
const [offset, setOffset] = useState({ x: 0, y: 0 });
const [modalPos, setModalPos] = useState({ x: "80%", y: "40%" });

  // Feedback Modal
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    name: "",
    email:"",
    mobile: "",
    status: "Success",
    price: "",
  });
useEffect(() => {
  const onMouseMove = (e: MouseEvent) => {
    if (dragging) {
      setModalPos({
        x: e.clientX - offset.x,
        y: e.clientY - offset.y,
      });
    }
  };
  const onMouseUp = () => setDragging(false);

  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);
  return () => {
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
  };
}, [dragging, offset]);
  // Fetch leads
  useEffect(() => {
    const fetchLeads = async () => {
      if (!userId || !adminEmail) return;
      try {
        const res = await axios.get(`/api/admin/leads/${userId}?adminEmail=${adminEmail}`);
        setUploadedLeads(res.data.uploadedLeads || []);
        setManualLeads(res.data.manualLeads || []);
      } catch (err) {
        console.error("Failed to fetch leads:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, [userId, adminEmail]);

  // Excel preview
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

  // Status toggle for uploaded leads
  const toggleUploadedStatus = async (index: number) => {
    const lead = uploadedLeads[index];
    const newStatus = lead.status === "pending" ? "complete" : "pending";

    try {
      await axios.patch(`/api/admin/leads/updateUploadedStatus`, {
        userId,
        fileName: lead.fileName,
        status: newStatus,
      });

      const updated = [...uploadedLeads];
      updated[index].status = newStatus;
      setUploadedLeads(updated);
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  // Submit Feedback
  const handleFeedbackSubmit = async () => {
    try {
      const res = await axios.post("/api/admin/leads/feedback", {
        ...feedbackData,
        adminEmail,
      });

      Swal.fire("Success!", "Feedback submitted successfully!", "success");
      setShowFeedback(false);
      setFeedbackData({ name: "",email:"", mobile: "", status: "Success", price: "" });
    } catch (err) {
      Swal.fire("Error!", "Failed to submit feedback.", "error");
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div style={styles.centered}>
        <Spinner animation="border" />
        <p>Loading leads...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem", position: "relative" }}>
      <h2 style={styles.heading}>User Leads</h2>

      {/* Feedback Icon */}
      <FaComments
        style={styles.feedbackIcon}
        title="Give Feedback"
        onClick={() => setShowFeedback(true)}
      />

      {/* Tabs */}
      <div style={styles.tabsContainer}>
        <Button
          variant={activeTab === "uploaded" ? "primary" : "outline-primary"}
          onClick={() => setActiveTab("uploaded")}
        >
          Uploaded Leads
        </Button>
        <Button
          variant={activeTab === "manual" ? "primary" : "outline-primary"}
          onClick={() => setActiveTab("manual")}
        >
          Manual Leads
        </Button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "uploaded" ? (
          <motion.div
            key="uploaded"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.3 }}
          >
            {uploadedLeads.length === 0 ? (
              <p className="text-center text-muted">No uploaded leads found.</p>
            ) : (
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>File Name</th>
                    <th>View</th>
                    <th>File Size (KB)</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {uploadedLeads.map((file, idx) => (
                    <tr key={idx}>
                      <td>{file.fileName}</td>
                      <td className="text-center">
                        <Button
                          size="sm"
                          variant="outline-success"
                          onClick={() => handleViewFile(file.fileUrl)}
                        >
                          View
                        </Button>
                      </td>
                      <td>{(file.fileSize / 1024).toFixed(2)}</td>
                      <td>
                        <Button
                          size="sm"
                          onClick={() => toggleUploadedStatus(idx)}
                          style={{
                            backgroundColor:
                              file.status === "complete" ? "green" : "orange",
                            color: "#fff",
                            border: "none",
                          }}
                        >
                          {file.status}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="manual"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
          >
            {manualLeads.length === 0 ? (
              <p className="text-center text-muted">No manual leads found.</p>
            ) : (
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Notes</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {manualLeads.map((lead, idx) => (
                    <tr key={idx}>
                      <td>{lead.name}</td>
                      <td>{lead.email || "—"}</td>
                      <td>{lead.phone}</td>
                      <td>{lead.notes || "—"}</td>
                      <td>
                        <span
                          style={{
                            backgroundColor:
                              lead.status === "complete" ? "green" : "orange",
                            color: "#fff",
                            padding: "2px 6px",
                            borderRadius: "4px",
                          }}
                        >
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </motion.div>
        )}
      </AnimatePresence>

            
{showModal && (
  <>
    {/* Backdrop */}
    <div
      onClick={closeModal}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.45)",
        zIndex: 1040,
      }}
    />

    {/* Inline modal */}
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        top: "50%",
        left: "58%",               // <-- main horizontal position (adjust 70-82%)
        transform: "translate(-50%, -50%)",
        zIndex: 1050,
        width: "60vw",             // <-- smaller width so it doesn't slip under sidebar
        maxWidth: "900px",
        minWidth: "320px",
        maxHeight: "85vh",
        display: "flex",
        flexDirection: "column",
        background: "white",
        borderRadius: 10,
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "0.75rem 1rem",
          backgroundColor: "#007bff",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h5 style={{ margin: 0 }}>📊 Excel Data Preview</h5>
        <button
          onClick={closeModal}
          aria-label="Close"
          style={{
            background: "transparent",
            border: "none",
            color: "white",
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          ✖
        </button>
      </div>

      {/* Body */}
      <div style={{ padding: 12, overflowY: "auto" }}>
        {excelData && excelData.length > 0 ? (
          <div style={{ overflowX: "auto" }}>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  {excelData[0].map((header: string, idx: number) => (
                    <th key={idx}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {excelData.slice(1).map((row: any[], i: number) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>{cell ?? "—"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        ) : (
          <p className="text-center text-muted">Unable to display Excel data.</p>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "0.75rem 1rem",
          borderTop: "1px solid #eee",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <Button variant="secondary" onClick={closeModal}>
          Close
        </Button>
      </div>
    </div>
  </>
)}

{/* 📝 Feedback Modal (Draggable) */}
{showFeedback && (
  <div
    style={{
      position: "fixed",
      top: modalPos.y,
      left: modalPos.x,
      transform: "translate(-50%, -50%)",
      zIndex: 9999,
    }}
    onMouseDown={(e) => e.stopPropagation()}
  >
    <div
      style={{
        background: "white",
        borderRadius: 10,
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        width: 420,
        cursor: dragging ? "grabbing" : "default",
      }}
    >
      {/* Draggable Header */}
      <div
        style={{
          background: "#007bff",
          color: "white",
          padding: "10px 15px",
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          cursor: "move",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
        onMouseDown={(e) => {
          setDragging(true);
          setOffset({
            x: e.clientX - parseFloat(modalPos.x),
            y: e.clientY - parseFloat(modalPos.y),
          });
        }}
      >
        <h5 style={{ margin: 0 }}>📝 Leads Feedback</h5>
        <button
          onClick={() => setShowFeedback(false)}
          style={{
            background: "transparent",
            border: "none",
            color: "white",
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          ✖
        </button>
      </div>

      {/* Modal Body */}
      <div style={{ padding: 15 }}>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label style={{ color: "#000", fontWeight: 500}} >Name</Form.Label>
            <Form.Control
              type="text"
              value={feedbackData.name}
              onChange={(e) =>
                setFeedbackData({ ...feedbackData, name: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={{ color: "#000", fontWeight: 500}}>Email</Form.Label>
            <Form.Control
              type="text"
              value={feedbackData.email}
              onChange={(e) =>
                setFeedbackData({ ...feedbackData, email: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={{ color: "#000", fontWeight: 500}}>Mobile Number</Form.Label>
            <Form.Control
              type="text"
              value={feedbackData.mobile}
              onChange={(e) =>
                setFeedbackData({ ...feedbackData, mobile: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={{ color: "#000", fontWeight: 500}}>Status</Form.Label>
            <Form.Select
              value={feedbackData.status}
              onChange={(e) =>
                setFeedbackData({ ...feedbackData, status: e.target.value })
              }
            >
              <option value="Success">Success</option>
              <option value="Unsuccess">Unsuccess</option>
            </Form.Select>
          </Form.Group>

          {feedbackData.status === "Success" && (
            <Form.Group className="mb-3">
              <Form.Label style={{ color: "#000", fontWeight: 500}}>Price (₹)</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter price"
                value={feedbackData.price || ""}
                onChange={(e) =>
                  setFeedbackData({ ...feedbackData, price: e.target.value })
                }
              />
            </Form.Group>
          )}
        </Form>
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "10px 15px",
          borderTop: "1px solid #eee",
          display: "flex",
          justifyContent: "flex-end",
          gap: "0.5rem",
        }}
      >
        <Button variant="secondary" onClick={() => setShowFeedback(false)}>
          Close
        </Button>
        <Button variant="primary" onClick={handleFeedbackSubmit}>
          Submit
        </Button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}

// ✅ Inline Styles
import { CSSProperties } from "react";

const styles: { [key: string]: CSSProperties } = {
  centered: {
    textAlign: "center",
    marginTop: "5rem",
  },
  heading: {
    textAlign: "center",
    marginBottom: "1.5rem",
    fontWeight: "bold",
  },
  tabsContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    marginBottom: "1.5rem",
  },
  feedbackIcon: {
    position: "absolute",
    bottom: "0.2rem",
    right: "1.5rem",
    fontSize: "1.8rem",
    color: "#007bff",
    cursor: "pointer",
    zIndex: 2000,
  },
  modalContainer: {
    position: "fixed",
    transform: "translate(-50%, -50%)",
    zIndex: 1050,
    width: "90%",
    maxWidth: "1200px",
  },
};
