"use client";
import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import axios from "axios";
import FoldLoader from "@/components/ui/FoldLoader";
import { toast } from "react-toastify";

interface IContact {
  _id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  adminReply?: string;
  repliedAt?: string;
}

const SuperAdminContacts: React.FC = () => {
  const [contacts, setContacts] = useState<IContact[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    const startTime = Date.now();

    axios
      .get("/api/admin/contact/getcontacts")
      .then((res) => {
        setContacts(res.data);
      })
      .catch((err) => {
        console.error("Error fetching contacts:", err);
        toast.error("Failed to fetch contacts 😢");
      })
      .finally(() => {
        const elapsed = Date.now() - startTime;
        const minDelay = 10000; // at least 1 sec loader
        const remaining = Math.max(0, minDelay - elapsed);

        setTimeout(() => setLoading(false), remaining);
      });
  }, []);

  return (
    <div className="container mt-4">
      {loading ? (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ height: "70vh" }}
        >
          <FoldLoader />
        </div>
      ) : contacts.length === 0 ? (
        <div
          className="d-flex justify-content-center align-items-center flex-column text-muted"
          style={{ height: "60vh" }}
        >
          <h5>No messages found 😔</h5>
        </div>
      ) : (
        <div>
          <h2 className="mb-4 text-center">
            📩 Contact Messages ({contacts.length})
          </h2>

          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Created At</th>
                <th>Admin Reply</th>
                <th>Replied At</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact._id}>
                  <td>{contact.name}</td>
                  <td>{contact.email}</td>
                  <td>{contact.message}</td>
                  <td>{new Date(contact.createdAt).toLocaleString()}</td>
                  <td>{contact.adminReply || "-"}</td>
                  <td>
                    {contact.repliedAt
                      ? new Date(contact.repliedAt).toLocaleString()
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default SuperAdminContacts;
