"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Table, Spinner, Button } from "react-bootstrap";

interface CashoutRequest {
  _id: string;
  amount: number;
  date: string;
  status: "pending" | "approved" | "rejected";
  ssLink?: string;
  method: "upi" | "qr" | "stripe";
  adminId?: string;
  adminName?: string; // populated from backend
}

interface Cashout {
  _id: string;
  userId: string;
  userEmail: string;
  qrLink?: string;
  upiId?: string;
  cashouts: CashoutRequest[];
}

export default function SuperAdminCashoutPage() {
  const [data, setData] = useState<Cashout[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch all cashout requests (with user email & admin info)
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/superadmin/cashout/cashoutrequest");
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

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading Cashouts...</p>
      </div>
    );

  return (
    <div className="p-4">
      <h2 className="fw-bold mb-4">💸 Cashout Overview (Super Admin)</h2>
      <Table bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>User Email</th>
            <th>Amount (₹)</th>
            <th>Method</th>
            <th>QR / UPI</th>
            <th>Status</th>
            <th>Admin</th>
            <th>Date</th>
            <th>Proof</th>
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
                  <td>{req.adminName || "-"}</td>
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
                </tr>
              ))
          )}
        </tbody>
      </Table>
    </div>
  );
}
