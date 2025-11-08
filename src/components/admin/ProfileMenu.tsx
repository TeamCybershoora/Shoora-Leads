"use client";

import { useState, useRef, useEffect } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { AnimatePresence } from "framer-motion";
import ProfileDrawer from "./ProfileDrawer";
import { useRouter } from "next/navigation"; // ✅ Correct import

const DEFAULT_IMAGE = "https://cdn-icons-png.flaticon.com/512/149/149071.png";

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const [drawerContent, setDrawerContent] = useState<"profile" | "settings" | null>(null);
  const [userName, setUserName] = useState("User");
  const [userEmail, setUserEmail] = useState("");
  const [userImage, setUserImage] = useState(DEFAULT_IMAGE);

  const menuRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter(); // ✅ initialize router

  // 🔹 Fetch user details
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const email = Cookies.get("user_email");
        if (!email) return;

        const res = await axios.post("/api/user/userdetails", { email });
        const user = res.data?.user;

        if (user) {
          setUserName(user.name || "User");
          setUserEmail(user.email || email);
          setUserImage(user.avatar?.trim() ? user.avatar : DEFAULT_IMAGE);

          Cookies.set("user_name", user.name || "User", { expires: 30 });
          Cookies.set("user_image", user.avatar || DEFAULT_IMAGE, { expires: 30 });
        }
      } catch (err) {
        console.error("❌ Failed to fetch user:", err);
      }
    };

    fetchUser();
  }, []);

  // 🔹 Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={menuRef} style={styles.container}>
      {/* Avatar Button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          ...styles.avatarButton,
          backgroundImage: `url(${userImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: userImage === DEFAULT_IMAGE ? "#fff" : "transparent",
        }}
      >
        {userImage === DEFAULT_IMAGE && userName.charAt(0).toUpperCase()}
      </button>

      {/* Dropdown */}
      {open && (
        <div style={styles.dropdown}>

          <ul style={styles.menuList}>
            <li>
              <button
                style={styles.menuItem}
                onClick={() => {
                  setDrawerContent("profile");
                  setOpen(false);
                }}
              >
                Profile
              </button>
            </li>
            <li>
              <button
                style={styles.menuItem}
                onClick={() => {
                  setDrawerContent("settings");
                  setOpen(false);
                }}
              >
                Settings
              </button>
            </li>
            <li>
              <button
                style={{ ...styles.menuItem, color: "red" }}
                onClick={() => {
                  Cookies.remove("user_name");
                  Cookies.remove("user_email");
                  Cookies.remove("user_image");
                  Cookies.remove("token");
                  Cookies.remove("theme");

                  // ✅ Redirect to login page
                  router.push("/frontend/auth/login");
                }}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}

      {/* Drawer */}
      <AnimatePresence>
        {drawerContent && (
          <ProfileDrawer
            type={drawerContent}
            onClose={() => setDrawerContent(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ----------------------- CSS ----------------------- */
const styles: Record<string, React.CSSProperties> = {
  container: {
    position: "relative",
    display: "inline-block",
  },
  avatarButton: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "linear-gradient(to right, #8B5CF6, #6366F1)",
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "1rem",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
  },
  dropdown: {
    position: "absolute",
    right: 0,
    top: "110%",
    width: "200px",
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    zIndex: 1000,
    padding: "8px 0",
  },
  userInfo: {
    textAlign: "center",
    padding: "8px 0",
    borderBottom: "1px solid #eee",
  },
  menuList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  menuItem: {
    width: "100%",
    textAlign: "left",
    background: "transparent",
    border: "none",
    padding: "8px 14px",
    fontSize: "0.9rem",
    cursor: "pointer",
    color: "#333",
    transition: "background 0.2s ease",
  },
};
