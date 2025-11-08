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
  return (
    <header style={{ ...styles.header, background: theme === "dark" ? "#111" : "#f9f9f9" }}>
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
          <Menu size={22} color={theme === "dark" ? "#fff" : "#000"} />
        </button>

        <span style={styles.title}>Super Admin Panel</span>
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
                : "linear-gradient(to right, #4338CA, #7C3AED)",
          }}
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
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
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
    transition: "background 0.5s ease",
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
    fontSize: "1.1rem",
    fontWeight: 600,
  },

  rightContainer: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },

  circleButton: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    border: "none",
    transition: "transform 0.3s ease, background 0.3s ease",
  },
};
