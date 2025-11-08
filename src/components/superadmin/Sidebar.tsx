"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/frontend/superadmin/dashboard" },
  { name: "Users", path: "/frontend/superadmin/users" },
  { name: "Admins", path: "/frontend/superadmin/admins" },
  { name: "Cashout Requests", path: "/frontend/superadmin/cashoutrequest" },
  { name: "Contact", path: "/frontend/superadmin/contact" },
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
          background: theme === "dark" ? "#111" : "#fff",
          color: theme === "dark" ? "#fff" : "#000",
          transition: "left 0.3s ease-in-out",
          boxShadow: "2px 0 8px rgba(0,0,0,0.2)",
          zIndex: 2000,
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
              color: theme === "dark" ? "#fff" : "#000",
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Brand title */}
        <div
          style={{
            padding: "1rem",
            fontWeight: "bold",
            fontSize: "1.5rem",
            background:
              "linear-gradient(to right, rgb(121 5 126), rgb(9 42 154))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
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
                  margin: "0.25rem 0",
                  fontWeight: active ? "bold" : 500,
                  fontSize: "1.2rem",
                }}
              >
                <Link
                  href={item.path}
                  onClick={onClose}
                  className="sidebar-link"
                  style={{
                    position: "relative",
                    display: "inline-block",
                    fontWeight: active ? "bold" : 500,
                    fontSize: "1.2rem",
                    backgroundImage:
                      "linear-gradient(90deg, #caa400, #ffd700, #ffb800, #ffd700, #caa400)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    textDecoration: "none",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                    width: "fit-content",
                    padding: "0.5rem 0.25rem",
                  }}
                >
                  {item.name}

                  {/* Active underline */}
                  <span
                    className="underline"
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: 0,
                      height: "2px",
                      width: active ? "100%" : "0%",
                      background:
                        "linear-gradient(90deg, #7a007a, #e100ff, #7a007a)",
                      borderRadius: "2px",
                      transition: "width 0.35s ease",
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

          .sidebar-link:hover .underline {
            transform-origin: left;
          }

          .sidebar-link:not(:hover) .underline {
            transform-origin: right;
          }
        `}</style>
      </aside>
    </>
  );
}
