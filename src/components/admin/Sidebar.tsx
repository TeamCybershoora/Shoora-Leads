"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/frontend/admin/dashboard" },
  { name: "Leads", path: "/frontend/admin/leads" },
  { name: "Cashout Request", path: "/frontend/admin/cashoutrequest" },
  { name: "Contact Us", path: "/frontend/admin/contact" },
];

export default function Sidebar({
  theme,
  open,
  onClose,
}: {
  theme: "light" | "dark";
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  // 🎨 Theme colors
  const colors = {
    light: {
      sidebarBg: "linear-gradient(180deg, #ffffff, #f3f4f6)",
      text: "#111827",
      glow: "0 0 12px rgba(0, 0, 0, 0.08)",
      accent: "linear-gradient(90deg, #0077ff, #00b2ff)",
      brand: "linear-gradient(90deg, #2563eb, #7c3aed)",
    },
    dark: {
      sidebarBg: "linear-gradient(180deg, #0a0a0a, #1a1a1a)",
      text: "#f9fafb",
      glow: "0 0 15px rgba(0, 224, 255, 0.25)",
      accent: "linear-gradient(90deg, #00e0ff, #0077ff)",
      brand: "linear-gradient(90deg, #00eaff, #00b2ff)",
    },
  };

  const activeTheme = colors[theme];

  return (
    <>
      {/* Overlay (mobile) */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-[1999] transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Sidebar */}
      <aside
        style={{
          position: "fixed",
          top: 0,
          left: open ? "0" : "-260px",
          height: "100%",
          width: "250px",
          background: activeTheme.sidebarBg,
          color: activeTheme.text,
          transition: "left 0.35s ease-in-out, background 0.5s ease",
          boxShadow: activeTheme.glow,
          borderRight:
            theme === "dark"
              ? "1px solid rgba(255,255,255,0.05)"
              : "1px solid rgba(0,0,0,0.05)",
          zIndex: 2000,
          backdropFilter: "blur(10px)",
        }}
        className="lg:left-0 lg:block"
      >
        {/* Close button (mobile) */}
        <div className="lg:hidden text-right p-2">
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: activeTheme.text,
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Brand title */}
        <div
          style={{
            padding: "1.25rem 1rem",
            fontWeight: "bold",
            fontSize: "1.5rem",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "#0072ff",
            textShadow:
              theme === "dark"
                ? "0 0 12px rgba(0,224,255,0.5)"
                : "0 0 8px rgba(0,0,0,0.1)",
          }}
        >
          CSLEADS Admin
        </div>

        {/* Menu links */}
        <nav style={{ padding: "0.75rem 1rem" }}>
          {menuItems.map((item) => {
            const active = pathname === item.path;
            return (
              <div
                key={item.name}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  margin: "0.35rem 0",
                }}
              >
                <Link
                  href={item.path}
                  onClick={onClose}
                  className="sidebar-link"
                  style={{
                    position: "relative",
                    display: "inline-block",
                    width: "fit-content",
                    fontWeight: active ? "bold" : 500,
                    fontSize: "1.1rem",
                    backgroundImage: activeTheme.accent,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    textDecoration: "none",
                    cursor: "pointer",
                    padding: "0.35rem 0.25rem",
                    transition: "all 0.3s ease",
                  }}
                >
                  {item.name}

                  {/* Underline exact word width */}
                  <span
                    className="underline"
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: 0,
                      height: "2px",
                      width: active ? "100%" : "0%",
                      background: activeTheme.accent,
                      borderRadius: "2px",
                      boxShadow:
                        theme === "dark"
                          ? "0 0 10px rgba(0,224,255,0.6)"
                          : "0 0 8px rgba(0,100,255,0.3)",
                      transition: "width 0.35s ease-in-out",
                    }}
                  />
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Inline CSS for hover animation */}
        <style jsx>{`
          .sidebar-link:hover .underline {
            width: 100%;
            transition: width 0.35s ease-in-out;
          }
          .sidebar-link .underline {
            transform-origin: left;
          }
        `}</style>
      </aside>
    </>
  );
}
