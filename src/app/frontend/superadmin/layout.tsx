"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/superadmin/Sidebar";
import Navbar from "@/components/superadmin/Navbar";
import Cookies from "js-cookie";
import { usePathname } from "next/navigation";

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [animating, setAnimating] = useState(false);
  const [overlayColor, setOverlayColor] = useState("white");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const pathname = usePathname();

  // ✅ detect if current route is profile page
  const isProfilePage = pathname.startsWith("/superadmin/profile");

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Load theme from cookies
  useEffect(() => {
    const savedTheme = Cookies.get("theme") as "dark" | "light" | undefined;
    if (savedTheme) {
      document.body.classList.add(savedTheme);
      setTheme(savedTheme);
    } else {
      document.body.classList.add("light");
    }
  }, []);

  // ✅ Toggle theme animation
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const nextColor = nextTheme === "dark" ? "black" : "white";
    setOverlayColor(nextColor);
    setAnimating(true);

    setTimeout(() => {
      document.body.classList.remove("dark", "light");
      document.body.classList.add(nextTheme);
      setTheme(nextTheme);
      Cookies.set("theme", nextTheme, { expires: 365 });
    }, 250);

    setTimeout(() => setAnimating(false), 600);
  };

  // ✅ Agar profile page hai, toh sidebar aur navbar mat dikhana
  if (isProfilePage) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: theme === "dark" ? "#000" : "#fff",
          color: theme === "dark" ? "#fff" : "#000",
          transition: "background 0.7s, color 0.7s",
          padding: "2rem",
        }}
      >
        {children}
      </div>
    );
  }

  // ✅ Normal layout (for all other superadmin pages)
  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme === "dark" ? "#000" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        transition: "background 0.7s, color 0.7s",
      }}
    >
      {/* Theme transition overlay */}
      {animating && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1050,
            pointerEvents: "none",
          }}
        >
          <div
            className="animate-expand"
            style={{
              width: "0",
              height: "0",
              borderRadius: "50%",
              backgroundColor: overlayColor,
            }}
          />
        </div>
      )}

      {/* ✅ Sidebar (Responsive) */}
      <Sidebar
        theme={theme}
        open={sidebarOpen || !isMobile}
        onClose={() => setSidebarOpen(false)}
        isMobile={isMobile}
      />

      {/* ✅ Main layout */}
      <div
        className={`flex flex-col transition-all duration-300 ${
          isMobile ? "" : "lg:ml-[250px]"
        }`}
      >
        <Navbar
          onToggleTheme={toggleTheme}
          theme={theme}
          isMobile={isMobile}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* ✅ Overlay for mobile when sidebar open */}
        {isMobile && sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
