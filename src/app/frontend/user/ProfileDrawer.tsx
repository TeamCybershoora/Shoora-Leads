"use client";

import React, { useRef, useState, Suspense, lazy, useEffect } from "react";
import axios from "axios";
import { FiChevronRight } from "react-icons/fi";
import SlidePageWrapper from "./profile/SlidePageWrapper";

// Lazy load account & transaction pages
const AccountPage = lazy(() => import("./profile/account/page"));
// const TransactionsPage = lazy(() => import("./profile/transactions/page"));

interface Props {
  open: boolean;
  onClose: () => void;
  theme: "light" | "dark";
}

export default function ProfileDrawer({ open, onClose, theme }: Props) {
  // ✅ User details state (fetched from backend)
  const [userName, setUserName] = useState<string>("John Doe");
  const [userEmail, setUserEmail] = useState<string>("john@example.com");
  const [userImage, setUserImage] = useState<string>(
    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
  );

  useEffect(() => {
    if (!open) return;

    const fetchUser = async () => {
      try {
        // Only email cookie for fetching
        const email = document.cookie
          .split("; ")
          .find((row) => row.startsWith("user_email="))
          ?.split("=")[1];
        if (!email) return;

        const res = await axios.post("/api/user/userdetails", { email });
        const user = res.data?.user;
        if (user) {
          setUserName(user.name || "John Doe");
          setUserEmail(user.email || email);
          setUserImage(user.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png");
        }
      } catch (err) {
        console.error("Failed to fetch user:", err);
      }
    };

    fetchUser();
  }, [open]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [activePage, setActivePage] = useState<"account" | "transactions" | "ot" | null>(null);

  const handleProfileClick = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("profileImage", file);
    formData.append("email", userEmail);

    try {
      setUploading(true);
      const response = await axios.post("/api/user/profilepicture", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data?.url) {
        setUserImage(response.data.url);
        console.log("✅ Profile updated successfully:", response.data.url);
      }
    } catch (error) {
      console.error("❌ Failed to upload image:", error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.3)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
          zIndex: 1999,
        }}
      />

      {/* Drawer */}
      <div
      style={{
        position: "fixed",
        top: 0,
        right: open ? 0 : "-100%",
        width: typeof window !== "undefined" && window.innerWidth > 768 ? "30%" : "100%",
        maxWidth: typeof window !== "undefined" && window.innerWidth > 768 ? "30%" : "100%",
        height: "100%",
        background: theme === "dark" ? "#111" : "#fff",
        color: theme === "dark" ? "white" : "black",
        boxShadow: "-2px 0 12px rgba(0,0,0,0.3)",
        transition: "right 0.3s ease",
        zIndex: 2000,
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
      }}
      >
        {/* Close button */}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            style={{ border: "none", background: "transparent", cursor: "pointer", fontSize: "1.5rem" }}
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div onClick={() => setActivePage("account")} style={buttonStyle(theme)}>
            Account <FiChevronRight />
          </div>
          <div onClick={() => setActivePage("transactions")} style={buttonStyle(theme)}>
            Transactions <FiChevronRight />
          </div>
          <div onClick={() => setActivePage("ot")} style={buttonStyle(theme)}>
            OT Section <FiChevronRight />
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={() => {
            window.location.href = "/logout";
          }}
          style={{
            marginTop: "auto",
            padding: "0.8rem 1rem",
            width: "100%",
            borderRadius: "8px",
            border: "none",
            background: "#e53935",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </div>

      {/* Slide Page rendering */}
      <SlidePageWrapper open={!!activePage} onClose={() => setActivePage(null)}>
        <Suspense fallback={<p style={{ textAlign: "center", marginTop: "2rem" }}>Loading...</p>}>
          {activePage === "account" && <AccountPage onBack={() => setActivePage(null)} />}
          {activePage === "ot" && (
            <div style={{ padding: "1rem" }}>
              <button
                onClick={() => setActivePage(null)}
                style={{ border: "none", background: "transparent", cursor: "pointer", fontSize: "1.2rem", marginBottom: "1rem" }}
              >
                ← Back
              </button>
              <h2>OT Section Coming Soon...</h2>
            </div>
          )}
        </Suspense>
      </SlidePageWrapper>
    </>
  );
}

const buttonStyle = (theme: "dark" | "light") => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0.8rem 1rem",
  borderRadius: "8px",
  background: theme === "dark" ? "#222" : "#f5f5f5",
  color: theme === "dark" ? "white" : "black",
  textDecoration: "none",
  fontWeight: 500,
  cursor: "pointer",
});
