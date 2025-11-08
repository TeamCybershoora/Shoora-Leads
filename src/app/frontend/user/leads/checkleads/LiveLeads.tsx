"use client";

import { useEffect, useState } from "react";
import {
  Table,
  Badge,
  Container,
  Row,
  Col,
  Card,
  Button,
} from "react-bootstrap";
import axios from "axios";
import Cookies from "js-cookie";
import FoldLoader from "@/components/ui/FoldLoader"; // 👈 import your loader component

interface Lead {
  name: string;
  phone: string;
  email: string;
  price: number;
}

export default function LiveLeadsPage() {
  const [loading, setLoading] = useState(true);
  const [successLeads, setSuccessLeads] = useState<Lead[]>([]);
  const [unsuccessLeads, setUnsuccessLeads] = useState<Lead[]>([]);
  const [activeTab, setActiveTab] = useState<"success" | "unsuccess">("success");
  const [currentPage, setCurrentPage] = useState(1);
  const leadsPerPage = 20;

  useEffect(() => {
    const fetchLeads = async () => {
      setLoading(true);
      try {
        const user_email = Cookies.get("user_email");
        if (!user_email) {
          console.error("User email cookie not found");
          setLoading(false);
          return;
        }

        const res = await axios.get(
          `/api/user/leads/checkleads/liveleads?email=${user_email}`
        );
        const latest = res.data.latestLeadResult;

        setSuccessLeads((latest?.success || []).slice().reverse());
        setUnsuccessLeads((latest?.unsuccess || []).slice().reverse());
      } catch (err) {
        console.error("Failed to fetch live leads:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  const indexOfLastLead = currentPage * leadsPerPage;
  const indexOfFirstLead = indexOfLastLead - leadsPerPage;
  const currentLeads =
    activeTab === "success"
      ? successLeads.slice(indexOfFirstLead, indexOfLastLead)
      : unsuccessLeads.slice(indexOfFirstLead, indexOfLastLead);

  const totalPages =
    activeTab === "success"
      ? Math.ceil(successLeads.length / leadsPerPage)
      : Math.ceil(unsuccessLeads.length / leadsPerPage);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  // 👇 replace old loader with clean component
  if (loading)
    return (
      <div style={{ marginTop: "6rem", marginLeft: "20rem", }}>
        <FoldLoader text="Loading live leads..." />
      </div>
    );

  return (
    <>
      <style>{`
        .neon-btn {
          transition: 0.3s;
          font-weight: 600;
          padding: 10px 22px;
          border-radius: 12px;
        }
        .neon-btn.active {
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          color: #fff;
          border: none;
        }
        .neon-btn.inactive {
          background: transparent;
          color: #8b5cf6;
          border: 2px solid rgba(139,92,246,0.5);
        }
        .glass-card {
          border-radius: 16px;
          overflow: hidden;
          backdrop-filter: blur(15px);
          background: rgba(255,255,255,0.08);
          box-shadow: 0 4px 25px rgba(0,0,0,0.25);
          border: 1px solid rgba(255,255,255,0.15);
        }
      `}</style>

      <Container fluid style={{ marginTop: "16px" }}>
        {/* Tabs */}
        <Row className="mb-3">
          <Col className="d-flex justify-content-center gap-3">
            <Button
              className={`neon-btn ${
                activeTab === "success" ? "active" : "inactive"
              }`}
              onClick={() => {
                setActiveTab("success");
                setCurrentPage(1);
              }}
            >
              Success Leads
            </Button>
            <Button
              className={`neon-btn ${
                activeTab === "unsuccess" ? "active" : "inactive"
              }`}
              onClick={() => {
                setActiveTab("unsuccess");
                setCurrentPage(1);
              }}
            >
              Unsuccess Leads
            </Button>
          </Col>
        </Row>

        {/* Leads Table */}
        <Row>
          <Col>
            <Card className="glass-card">
              <Card.Header
                style={{
                  background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
                  color: "white",
                  fontWeight: 600,
                  fontSize: "18px",
                  textAlign: "center",
                  letterSpacing: "0.5px",
                }}
              >
                {activeTab === "success"
                  ? "📡 Live Leads (Success)"
                  : "❌ Live Leads (Unsuccess)"}
              </Card.Header>

              <Card.Body style={{ padding: 0 }}>
                <Table
                  responsive
                  hover
                  className="mb-0"
                  style={{ textAlign: "center", color: "#e0e0e0" }}
                >
                  <thead
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      color: "#cbd5e1",
                    }}
                  >
                    <tr>
                      <th style={{ padding: "12px" }}>Name</th>
                      <th style={{ padding: "12px" }}>Phone</th>
                      <th style={{ padding: "12px" }}>Email</th>
                      <th style={{ padding: "12px" }}>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentLeads.map((lead, i) => (
                      <tr key={i}>
                        <td style={{ padding: "12px" }}>{lead.name}</td>
                        <td style={{ padding: "12px" }}>{lead.phone}</td>
                        <td style={{ padding: "12px" }}>{lead.email}</td>
                        <td style={{ padding: "12px" }}>
                          <Badge
                            style={{
                              background:
                                activeTab === "success"
                                  ? "linear-gradient(90deg,#22d3ee,#3b82f6)"
                                  : "linear-gradient(90deg,#f43f5e,#ec4899)",
                              padding: "8px 14px",
                              borderRadius: "14px",
                            }}
                          >
                            ₹{lead.price}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                    {currentLeads.length === 0 && (
                      <tr>
                        <td colSpan={4} style={{ padding: "12px" }}>
                          No {activeTab} leads found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </Card.Body>

              {/* Pagination */}
              {totalPages > 1 && (
                <Card.Footer className="d-flex justify-content-center gap-2">
                  <Button
                    variant="outline-light"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Prev
                  </Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (num) => (
                      <Button
                        key={num}
                        style={{
                          background:
                            num === currentPage
                              ? "linear-gradient(90deg, #3b82f6, #8b5cf6)"
                              : "transparent",
                          color: num === currentPage ? "#fff" : "#8b5cf6",
                          border:
                            num === currentPage
                              ? "none"
                              : "2px solid rgba(139,92,246,0.5)",
                        }}
                        onClick={() => handlePageChange(num)}
                      >
                        {num}
                      </Button>
                    )
                  )}
                  <Button
                    variant="outline-light"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </Card.Footer>
              )}
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}
