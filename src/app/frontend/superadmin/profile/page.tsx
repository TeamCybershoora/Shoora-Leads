"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [editableUser, setEditableUser] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [passwords, setPasswords] = useState({ newPass: "", confirm: "" });
  const [uploading, setUploading] = useState(false);
  const [userImage, setUserImage] = useState(
    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
  );

  const savedTheme = Cookies.get("theme") as "dark" | "light" | undefined;
  const theme = savedTheme === "dark" ? "dark" : "light";

  const colors = {
    bg: theme === "dark" ? "#1f1f1f" : "#f9fafb",
    card: theme === "dark" ? "#2c2c2c" : "#fff",
    text: theme === "dark" ? "#e5e7eb" : "#111827",
    border: theme === "dark" ? "#444" : "#d1d5db",
    button: theme === "dark" ? "#6366f1" : "#4f46e5",
  };

  // ✅ Fetch Super Admin details
  useEffect(() => {
    const fetchUser = async () => {
      const email = Cookies.get("user_email");
      if (!email) return;
      setLoading(true);
      try {
        const res = await axios.post("/api/superadmin/profile/details", { email });
        const userData = res.data.user;
        setUser(userData);
        setEditableUser({
  name: userData.name || "",
  phone: userData.phone || "",
  address: userData.address || "",
  bio: userData.bio || "",
});

setUserImage(
  userData.avatar && userData.avatar.trim() !== ""
    ? userData.avatar
    : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
);

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setEditableUser((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!user?.email) return;
    setSaving(true);
    try {
      const res = await axios.post("/api/superadmin/profile/updateprofile", {
        email: user.email,
        ...editableUser,
        password:
          passwords.newPass && passwords.newPass === passwords.confirm
            ? passwords.newPass
            : undefined,
      });
      if (res.data.success) {
        setUser(res.data.user);
        alert("Super Admin profile updated successfully!");
      } else {
        alert(res.data.message || "Failed to update profile");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };
   const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profileImage", file);
    formData.append("email", Cookies.get("user_email") || "");

    try {
      setUploading(true);
      const response = await axios.post("/api/superadmin/profile/profilepicture", formData, {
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

  // 🔹 Open File Picker when Image Clicked
  const handleImageClick = () => {
    document.getElementById("profileUpload")?.click();
  };

  if (loading) {
    return (
      <div
        style={{
          background: colors.bg,
          color: colors.text,
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        Loading Super Admin Profile...
      </div>
    );
  }

  return (
    <div
      style={{
        background: colors.bg,
        color: colors.text,
        padding: "1.5rem",
        height: "100%",
        overflowY: "auto",
      }}
    >
      <h2 style={{ marginBottom: "1.5rem", textAlign: "center" }}>
        Super Admin Profile
      </h2>

      {/* Profile Image */}
       <div
        style={{
          textAlign: "center",
          marginBottom: "1.5rem",
          position: "relative",
        }}
      >
        {/* Profile Image */}
        <img
          src={userImage}
          alt="profile"
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            border: "2px solid #ccc",
            objectFit: "cover",
            cursor: "pointer",
            opacity: uploading ? 0.6 : 1,
            transition: "all 0.3s ease",
            marginLeft: "8rem",
          }}
          onClick={handleImageClick}
        />

        {/* Hidden File Input */}
        <input
          id="profileUpload"
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        {/* Uploading Indicator */}
        {uploading && (
          <p
            style={{
              color: "#888",
              fontSize: "0.9rem",
              marginTop: "8px",
            }}
          >
            Uploading...
          </p>
        )}
      </div>

      {/* Main Card */}
      <div
        style={{
          background: colors.card,
          padding: "1rem",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          border: `1px solid ${colors.border}`,
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        {/* Email */}
        <div style={{ marginBottom: "1rem" }}>
          <label>Email</label>
          <input
            type="email"
            disabled
            value={user?.email || ""}
            style={{
              width: "100%",
              padding: "0.6rem",
              borderRadius: "8px",
              border: `1px solid ${colors.border}`,
              background: theme === "dark" ? "#3a3a3a" : "#f3f4f6",
              color: colors.text,
            }}
          />
        </div>

        {/* Name */}
        <div style={{ marginBottom: "1rem" }}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={editableUser.name || ""}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "0.6rem",
              borderRadius: "8px",
              border: `1px solid ${colors.border}`,
              background: "transparent",
              color: colors.text,
            }}
          />
        </div>

        {/* Phone */}
        <div style={{ marginBottom: "1rem" }}>
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            value={editableUser.phone || ""}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "0.6rem",
              borderRadius: "8px",
              border: `1px solid ${colors.border}`,
              background: "transparent",
              color: colors.text,
            }}
          />
        </div>

        {/* Address */}
        <div style={{ marginBottom: "1rem" }}>
          <label>Address</label>
          <input
            type="text"
            name="address"
            value={editableUser.address || ""}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "0.6rem",
              borderRadius: "8px",
              border: `1px solid ${colors.border}`,
              background: "transparent",
              color: colors.text,
            }}
          />
        </div>

        {/* Bio */}
        <div style={{ marginBottom: "1rem" }}>
          <label>Bio</label>
          <textarea
            name="bio"
            value={editableUser.bio || ""}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "0.6rem",
              borderRadius: "8px",
              border: `1px solid ${colors.border}`,
              minHeight: "70px",
              background: "transparent",
              color: colors.text,
            }}
          />
        </div>

        {/* Role + Status */}
        <div style={{ marginBottom: "1rem", display: "flex", gap: "1rem" }}>
          <div style={{ flex: 1 }}>
            <label>Role</label>
            <input
              type="text"
              disabled
              value={user?.role || "Super Admin"}
              style={{
                width: "100%",
                padding: "0.6rem",
                borderRadius: "8px",
                border: `1px solid ${colors.border}`,
                background: theme === "dark" ? "#3a3a3a" : "#f3f4f6",
                color: colors.text,
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label>Status</label>
            <input
              type="text"
              disabled
              value={user?.status || "Active"}
              style={{
                width: "100%",
                padding: "0.6rem",
                borderRadius: "8px",
                border: `1px solid ${colors.border}`,
                background: theme === "dark" ? "#3a3a3a" : "#f3f4f6",
                color: colors.text,
              }}
            />
          </div>
        </div>

        {/* Change Password */}
        <div style={{ marginTop: "1rem" }}>
          <button
            onClick={() => setShowPasswordFields(!showPasswordFields)}
            style={{
              background: "none",
              border: "none",
              color: colors.button,
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Change Password &gt;
          </button>

          {showPasswordFields && (
            <div style={{ marginTop: "1rem" }}>
              <input
                type="password"
                placeholder="New password"
                onChange={(e) =>
                  setPasswords({ ...passwords, newPass: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "0.6rem",
                  borderRadius: "8px",
                  border: `1px solid ${colors.border}`,
                  marginBottom: "0.5rem",
                  background: "transparent",
                  color: colors.text,
                }}
              />
              <input
                type="password"
                placeholder="Confirm new password"
                onChange={(e) =>
                  setPasswords({ ...passwords, confirm: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "0.6rem",
                  borderRadius: "8px",
                  border: `1px solid ${colors.border}`,
                  background: "transparent",
                  color: colors.text,
                }}
              />
            </div>
          )}
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "0.8rem", marginTop: "1.5rem" }}>
          <button
            onClick={handleSave}
            disabled={saving}
            style={{
              flex: 1,
              background: colors.button,
              color: "white",
              border: "none",
              padding: "0.8rem",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={() => window.location.reload()}
            style={{
              flex: 1,
              background: theme === "dark" ? "#3f3f46" : "#e5e7eb",
              color: colors.text,
              border: "none",
              padding: "0.8rem",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

