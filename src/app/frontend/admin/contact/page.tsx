"use client";
import { useEffect, useState } from "react";
import { Table, Button, Modal, Form } from "react-bootstrap";
import axios from "axios";
import Cookies from "js-cookie";
import FoldLoader from "@/components/ui/FoldLoader";
import { toast } from "react-toastify"; // ✅ Global Toastify

interface IContact {
  _id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  adminId?: string;
  adminReply?: string;
  repliedAt?: string;
}

const ContactsPage: React.FC = () => {
  const [contacts, setContacts] = useState<IContact[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [selectedContact, setSelectedContact] = useState<IContact | null>(null);
  const [replyText, setReplyText] = useState<string>("");

  // ✅ Fetch contacts after 1 second delay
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
      const minDelay = 1000; // ⏳ Minimum loader 1 second
      const remaining = Math.max(0, minDelay - elapsed);

      // Wait remaining time only if API was too fast
      setTimeout(() => setLoading(false), remaining);
    });
}, []);

  // ✅ Handle reply click
  const handleReplyClick = (contact: IContact) => {
    setSelectedContact(contact);
    setReplyText(contact.adminReply || "");
    setShowModal(true);
  };

  // ✅ Handle send reply
  const handleSendReply = () => {
    if (!selectedContact) return;
    const adminEmail = Cookies.get("user_email");

    axios
      .post(`/api/admin/contact/reply`, {
        reply: replyText,
        contactId: selectedContact._id,
        adminEmail,
      })
      .then(() => {
        setContacts((prev) =>
          prev.map((c) =>
            c._id === selectedContact._id
              ? { ...c, adminReply: replyText, repliedAt: new Date().toISOString() }
              : c
          )
        );
        setShowModal(false);
        toast.success("✅ Reply sent successfully!");
      })
      .catch((err) => {
        console.error("Error sending reply:", err);
        toast.error("Failed to send reply 😞");
      });
  };

  return (
    <div className="container mt-4">

      {/* ✅ Loader while fetching data */}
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
      <h2 className="mb-4 text-center">📩 Contact Messages</h2>

        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Created At</th>
              <th>Admin Reply</th>
              <th>Replied At</th>
              <th>Action</th>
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
                <td>
                  {contact.adminReply ? (
                    <Button variant="success" size="sm" disabled>
                      ✅ Replied
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleReplyClick(contact)}
                    >
                      Reply
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
        </div>
      )}

      {/* ✅ Reply Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Reply to {selectedContact?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Reply Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply here..."
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleSendReply}>
            Send
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ContactsPage;
