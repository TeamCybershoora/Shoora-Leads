"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { Table, Button, Form, Modal, Container } from "react-bootstrap";
import { FiEye, FiSlash, FiUsers, FiUserCheck, FiFileText, FiCheckCircle } from "react-icons/fi";
import "bootstrap/dist/css/bootstrap.min.css";

interface IUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  status: "active" | "inactive" | "banned";
  role: "user" | "admin" | "superadmin";
  avatar?: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<IUser[]>([]);
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState<IUser[]>([]);
  const [modalUser, setModalUser] = useState<IUser | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const theme = (Cookies.get("theme") as "dark" | "light" | undefined) || "light";
  const isDark = theme === "dark";

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axios.get("/api/superadmin/admins?role=admin");
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    }
    fetchUsers();
  }, []);

  useEffect(() => {
    setFilteredUsers(
      users.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, users]);

  const handleView = (user: IUser) => {
    setModalUser(user);
    setModalOpen(true);
  };

  // ✅ Disable / Enable
  const handleDisable = async (user: IUser) => {
    try {
      const newStatus = user.status === "active" ? "inactive" : "active";
      await axios.put(`/api/superadmin/admins/${user._id}/status`, { status: newStatus });
      setUsers((prev) =>
        prev.map((u) => (u._id === user._id ? { ...u, status: newStatus } : u))
      );
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const handleMakeAdmin = async (user: IUser) => {
    try {
      await axios.put(`/api/superadmin/admins/${user._id}/role`, { role: "user" });
      setUsers((prev) => prev.filter((u) => u._id !== user._id));
    } catch (err) {
      console.error("Error updating role:", err);
    }
  };

  const handleViewLeads = (user: IUser) => {
    console.log("View Leads of:", user.name);
  };

  return (
    <Container fluid className={isDark ? "dark-theme" : "light-theme"} style={{ padding: "1rem" }}>
      <h2 style={styles.heading}>Manage Admins</h2>

      {/* 🔹 Search Section */}
      <div className="search-section">
        <Form.Control
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* 🔹 Table Section */}
      <div className="table-section">
        <div className="table-wrapper">
          <Table bordered hover className="users-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Status</th> {/* ✅ New column */}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, idx) => (
                <tr key={user._id}>
                  <td>{idx + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone || "-"}</td>

                  {/* ✅ Status Column with icon + text */}
                  <td>
                    <Button
                      variant={
                        user.status === "active" ? "outline-success" : "outline-danger"
                      }
                      size="sm"
                      onClick={() => handleDisable(user)}
                      className="d-flex align-items-center justify-content-center gap-2"
                    >
                      {user.status === "active" ? (
                        <>
                          <FiCheckCircle size={16} />
                          <span>Enabled</span>
                        </>
                      ) : (
                        <>
                          <FiSlash size={16} />
                          <span>Disabled</span>
                        </>
                      )}
                    </Button>
                  </td>

                  {/* ✅ Action Column */}
                  <td>
                    <div className="action-btns">
                      <Button variant="outline-primary" size="sm" onClick={() => handleView(user)}>
                        <FiEye size={18} />
                      </Button>

                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => handleViewLeads(user)}
                      >
                        <FiFileText size={18} />
                      </Button>

                      <Button
                        variant="outline-warning"
                        size="sm"
                        onClick={() => handleMakeAdmin(user)}
                      >
                        <FiUserCheck size={18} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>

      {/* 🔹 Modal same as before */}
      <Modal show={modalOpen} onHide={() => setModalOpen(false)} centered>
        <Modal.Header closeButton style={styles.modalHeader}>
          <Modal.Title>User Details</Modal.Title>
        </Modal.Header>
        <Modal.Body style={styles.modalBody}>
          {modalUser && (
            <>
              <p><b>Name:</b> {modalUser.name}</p>
              <p><b>Email:</b> {modalUser.email}</p>
              <p><b>Mobile:</b> {modalUser.phone || "-"}</p>
              <p><b>Role:</b> {modalUser.role}</p>
              <p><b>Status:</b> {modalUser.status}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setModalOpen(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

     <style jsx>{`
  .search-section {
    display: flex;
    justify-content: center;
    margin-bottom: 1.5rem;
  }

  .search-input {
    padding: 0.6rem;
    font-size: 1rem;
    border-radius: 6px;
    transition: all 0.2s ease;
    color: ${isDark ? "white" : "black"};
    background-color: ${isDark ? "#2b2b2b" : "#fff"};
    border: 1px solid ${isDark ? "#444" : "#ccc"};
    width: 100%;
    max-width: 400px;
  }

  /* ✅ Table wrapper now scrolls only inside table area */
  .table-section {
    width: 100%;
    overflow-x: hidden;
  }

  .table-wrapper {
    width: 100%;
    overflow-x: auto;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  }

  .users-table {
    width: 100%;
    min-width: 800px;
    border-radius: 10px;
    background-color: ${isDark ? "#1e1e1e" : "#f8f9fa"};
    color: ${isDark ? "white" : "black"};
    table-layout: fixed;
  }

  .users-table thead {
    background-color: ${isDark ? "#2d2d2d" : "#e9ecef"};
  }

  .users-table th,
  .users-table td {
    text-align: center;
    vertical-align: middle;
  }

  .action-btns {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
  }

  /* ✅ Mobile responsive fix */
  @media (max-width: 768px) {
    .table-wrapper {
      overflow-x: auto;
    }

    .users-table {
      min-width: 700px; /* Allow scroll within table only */
    }

    .search-input {
      max-width: 90%;
    }
  }
`}</style>

    </Container>
  );
}

const styles: Record<string, React.CSSProperties> = {
  heading: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "1rem",
    background: "linear-gradient(to right, rgb(162,26,168), rgb(113,34,255))",
    WebkitBackgroundClip: "text",
    color: "transparent",
  },
  modalHeader: {
    background: "linear-gradient(to right, rgb(162,26,168), rgb(113,34,255))",
    color: "white",
  },
  modalBody: {
    fontSize: "1rem",
  },
};
