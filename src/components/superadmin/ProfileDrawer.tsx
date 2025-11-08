// ProfileDrawer.tsx
"use client";
import { motion } from "framer-motion";
import ProfilePage from "@/app/frontend/superadmin/profile/page";
import SettingsPage from "@/app/frontend/superadmin/profile/settings/page";
import Cookies from "js-cookie";

export default function ProfileDrawer({
  type,
  onClose,
}: {
  type: "profile" | "settings";
  onClose: () => void;
}) {
  const drawerWidth = typeof window !== "undefined" && window.innerWidth < 768 ? "100%" : "30%";

  // ✅ Get current theme from cookies
  const theme = (Cookies.get("theme") as "light" | "dark") || "light";
  const bgColor = theme === "dark" ? "#111" : "#fff";
  const textColor = theme === "dark" ? "#fff" : "#000";

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40"
        style={{ backgroundColor: theme === "dark" ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.3)" }}
        onClick={onClose}
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.3 }}
        style={{
          width: drawerWidth,
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          background: bgColor,
          color: textColor,
          zIndex: 50,
          boxShadow: "-2px 0 25px rgba(0,0,0,0.25)",
          padding: "1.5rem",
          overflowY: "auto",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            border: "none",
            background: "transparent",
            fontSize: "1.5rem",
            color: textColor,
            cursor: "pointer",
          }}
        >
          &times;
        </button>

        {type === "profile" && <ProfilePage />}
        {type === "settings" && <SettingsPage />}
      </motion.div>
    </>
  );
}
