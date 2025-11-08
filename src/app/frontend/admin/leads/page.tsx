"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { Table, Button, Container, Spinner } from "react-bootstrap";
import { FiEye } from "react-icons/fi";
import "bootstrap/dist/css/bootstrap.min.css";
import { useRouter } from "next/navigation";

// ✅ Updated Lead Interface (backend model ke hisaab se)
interface ILead {
  _id: string;
  userId: {
    _id: string;
    name: string;
    email: string;
  };
  adminGranted?: {
    _id: string;
    name?: string;
    email?: string;
  } | null; // 👈 admin ka ObjectId reference ya null
  fileAdded: boolean;
  manualLeads: {
    name: string;
    email?: string;
    phone: string;
    notes?: string;
    status: "pending" | "complete";
  }[];
  uploadedLeads: {
    fileName: string;
    fileUrl: string;
    fileSize: number;
    status: "pending" | "complete";
  }[];
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<ILead[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const theme = (Cookies.get("theme") as "dark" | "light" | undefined) || "light";
  const isDark = theme === "dark";

  // 🔹 Fetch all user leads where fileAdded:true or adminGranted:true
  useEffect(() => {
    async function fetchLeads() {
      try {
        const res = await axios.get("/api/admin/leads");
        setLeads(res.data);
      } catch (err) {
        console.error("Error fetching leads:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchLeads();
  }, []);

  if (loading) {
    return (
      <Container style={styles.loadingContainer}>
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container fluid style={styles.container}>
      <h2 style={styles.heading}>📁 Uploaded & Manual Leads</h2>

      <Table
        bordered
        hover
        responsive
        style={{
          ...styles.table,
          backgroundColor: isDark ? "#1e1e1e" : "#f8f9fa",
          color: isDark ? "white" : "black",
        }}
      >
        <thead
          style={{
            ...styles.tableHead,
            backgroundColor: isDark ? "#2d2d2d" : "#e9ecef",
          }}
        >
          <tr>
            <th>S.No</th>
            <th>User Name</th>
            <th>Email</th>
            <th>Manual Leads</th>
            <th>Uploaded Files</th>
            <th>Granted By (Admin)</th>
            <th>File Added</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {leads.length === 0 ? (
            <tr>
              <td colSpan={8} style={{ textAlign: "center" }}>
                No Leads Found
              </td>
            </tr>
          ) : (
            leads.map((lead, index) => (
              <tr key={lead._id}>
                <td>{index + 1}</td>
                <td>{lead.userId?.name}</td>
                <td>{lead.userId?.email}</td>
                <td>{lead.manualLeads?.length || 0}</td>
                <td>{lead.uploadedLeads?.length || 0}</td>

                {/* ✅ adminGranted ab object ya null hai */}
                <td>
                  {lead.adminGranted ? (
                    <span style={{ color: "limegreen", fontWeight: 600 }}>
                      {lead.adminGranted.email || "Granted"}
                    </span>
                  ) : (
                    <span style={{ color: "red", fontWeight: 600 }}>No</span>
                  )}
                </td>

                <td>
                  <span
                    style={{
                      color: lead.fileAdded ? "#007bff" : "#aaa",
                      fontWeight: 600,
                    }}
                  >
                    {lead.fileAdded ? "Yes" : "No"}
                  </span>
                </td>

                <td>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => router.push(`/frontend/admin/leads/${lead.userId._id}`)}
                    style={styles.iconBtn}
                  >
                    <FiEye size={18} />
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </Container>
  );
}

// 🔹 Inline Styles
const styles = {
  container: {
    padding: "2rem",
    minHeight: "100vh",
  },
  heading: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "1.5rem",
    background: "linear-gradient(to right, rgb(162,26,168), rgb(113,34,255))",
    WebkitBackgroundClip: "text",
    color: "transparent",
  },
  table: {
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  tableHead: {
    fontWeight: "bold",
    fontSize: "1rem",
  },
  iconBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
  },
};
