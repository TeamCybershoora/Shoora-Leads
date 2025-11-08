"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { Table, Button, Modal, Form, Spinner } from "react-bootstrap";

interface CashoutRequest {
  _id: string;
  amount: number;
  date: string;
  status: "pending" | "approved" | "rejected";
  ssLink?: string;
  method: "upi" | "qr" | "stripe";
}

interface Cashout {
  _id: string;
  userId: string;
  userEmail: string;
  qrLink?: string;
  upiId?: string;
  cashouts: CashoutRequest[];
}

export default function AdminCashoutPage() {
  const [data, setData] = useState<Cashout[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState<{
    cashoutId: string;
    userId: string;
  } | null>(null);
  const [ssFile, setSsFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  // ✅ Fetch all cashout requests (with user email populated)
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/admin/cashout/cashoutrequest");
      setData(res.data.cashouts);
    } catch (err) {
      console.error("Fetch cashouts error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Handle Approve / Reject
  const handleStatusChange = async (
    userId: string,
    cashoutId: string,
    status: "approved" | "rejected"
  ) => {
    if (status === "approved") {
      setSelected({ cashoutId, userId });
      setShowModal(true);
      return;
    }

    // Reject direct
    await updateStatus(userId, cashoutId, status, null);
  };

  // ✅ Upload screenshot & approve
  const handleApprove = async () => {
    if (!ssFile || !selected) return alert("Please upload proof image!");
    await updateStatus(selected.userId, selected.cashoutId, "approved", ssFile);
    setShowModal(false);
    setSsFile(null);
    setSelected(null);
  };

  // ✅ Update status with admin email from cookie
  const updateStatus = async (
    userId: string,
    cashoutId: string,
    status: "approved" | "rejected",
    file: File | null
  ) => {
    try {
      setUploading(true);
      const adminEmail = Cookies.get("user_email"); // ⚡ admin email from cookie

      if (!adminEmail) {
        alert("Admin email not found in cookies!");
        return;
      }

      const form = new FormData();
      form.append("status", status);
      form.append("adminEmail", adminEmail); // send admin email to backend
      if (file) form.append("ss", file);

      await axios.post(
        `/api/admin/cashout/updatestatus?userId=${userId}&cashoutId=${cashoutId}`,
        form,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      fetchData();
    } catch (err) {
      console.error("Status update failed:", err);
    } finally {
      setUploading(false);
    }
  };

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading Cashouts...</p>
      </div>
    );

  return (
    <div className="p-4">
      <h2 className="fw-bold mb-4">💸 Cashout Management</h2>
      <Table bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>User Email</th>
            <th>Amount (₹)</th>
            <th>Method</th>
            <th>QR / UPI</th>
            <th>Status</th>
            <th>Date</th>
            <th>Proof</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.flatMap((user) =>
            user.cashouts
              .slice()
              .reverse()
              .map((req) => (
                <tr key={req._id}>
                  <td>{user.userEmail}</td>
                  <td>{req.amount}</td>
                  <td className="text-capitalize">{req.method}</td>
                  <td>
                    {req.method === "qr" ? (
                      user.qrLink ? (
                        <Button
                          variant="info"
                          size="sm"
                          onClick={() => window.open(user.qrLink, "_blank")}
                        >
                          View QR
                        </Button>
                      ) : (
                        <span className="text-muted">No QR uploaded</span>
                      )
                    ) : (
                      user.upiId || <span className="text-muted">No UPI</span>
                    )}
                  </td>
                  <td
                    className={`fw-bold ${
                      req.status === "approved"
                        ? "text-success"
                        : req.status === "rejected"
                        ? "text-danger"
                        : "text-warning"
                    }`}
                  >
                    {req.status.toUpperCase()}
                  </td>
                  <td>{new Date(req.date).toLocaleString()}</td>
                  <td>
                    {req.ssLink ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => window.open(req.ssLink, "_blank")}
                      >
                        View
                      </Button>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>
                    {req.status === "pending" ? (
                      <div className="d-flex gap-2">
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() =>
                            handleStatusChange(user._id, req._id, "approved")
                          }
                        >
                          Approve
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() =>
                            handleStatusChange(user._id, req._id, "rejected")
                          }
                        >
                          Reject
                        </Button>
                      </div>
                    ) : (
                      <span>-</span>
                    )}
                  </td>
                </tr>
              ))
          )}
        </tbody>
      </Table>

      {/* ✅ Modal for approving with screenshot */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Upload Proof Screenshot</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Upload Screenshot (proof of payment)</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={(e) => setSsFile(e.target.files?.[0] || null)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button
            variant="success"
            onClick={handleApprove}
            disabled={uploading || !ssFile}
          >
            {uploading ? "Saving..." : "Approve"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
