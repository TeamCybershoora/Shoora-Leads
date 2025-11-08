"use client";

import { Moon, Sun, Menu } from "lucide-react";
import ProfileMenu from "./ProfileMenu";

export default function Navbar({
  onToggleTheme,
  theme,
  isMobile = false,
  onMenuClick,
}: {
  onToggleTheme: () => void;
  theme: "light" | "dark";
  isMobile?: boolean;
  onMenuClick?: () => void;
}) {
  // 💡 Neon + gradient theme colors
  const colors = {
    light: {
      bg: "linear-gradient(90deg, #f9fafb, #eef2ff)",
      text: "#111827",
      title: "linear-gradient(90deg, #2563eb, #7c3aed)",
      shadow: "0 2px 10px rgba(0,0,0,0.08)",
      buttonGlow: "0 0 8px rgba(99,102,241,0.5)",
    },
    dark: {
      bg: "linear-gradient(90deg, #0a0a0a, #1f1f1f)",
      text: "#f9fafb",
      title: "linear-gradient(90deg, #00e0ff, #0077ff)",
      shadow: "0 0 12px rgba(0, 224, 255, 0.2)",
      buttonGlow: "0 0 10px rgba(0,224,255,0.6)",
    },
  };

  const active = colors[theme];

  return (
    <header
      style={{
        ...styles.header,
        background: active.bg,
        color: active.text,
        boxShadow: active.shadow,
      }}
    >
      {/* Left Side */}
      <div style={styles.leftContainer}>
        {/* Hamburger menu (mobile only) */}
        <button
          onClick={onMenuClick}
          style={{
            ...styles.menuButton,
            display: isMobile ? "block" : "none",
          }}
        >
          <Menu size={22} color={active.text} />
        </button>

        <span
          style={{
            ...styles.title,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "#0072ff",
          }}
        >
          Admin Panel
        </span>
      </div>

      {/* Right Side */}
      <div style={styles.rightContainer}>
        {/* Circular Theme Toggle */}
        <button
          onClick={onToggleTheme}
          style={{
            ...styles.circleButton,
            background:
              theme === "light"
                ? "linear-gradient(to right, #6366F1, #8B5CF6)"
                : "linear-gradient(to right, #00e0ff, #0077ff)",
            boxShadow: active.buttonGlow,
          }}
        >
          {theme === "light" ? (
            <Moon size={18} color="#fff" />
          ) : (
            <Sun size={18} color="#000" />
          )}
        </button>

        {/* Profile Menu */}
        <ProfileMenu />
      </div>
    </header>
  );
}

/* -------------------------- CSS OBJECTS BELOW -------------------------- */
const styles: Record<string, React.CSSProperties> = {
  header: {
    height: "56px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 1.5rem",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    transition: "background 0.5s ease, color 0.5s ease",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },

  leftContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  menuButton: {
    border: "none",
    background: "transparent",
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background 0.3s",
    marginLeft: "-1rem",
  },

  title: {
    fontSize: "1.15rem",
    fontWeight: 700,
    letterSpacing: "0.5px",
  },

  rightContainer: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },

  circleButton: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    border: "none",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
};
