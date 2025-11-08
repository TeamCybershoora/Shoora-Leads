"use client";
import Link from "next/link";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import DynamicPageModal from "./DynamicPageModal";

const Footer = () => {
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [modalOpen, setModalOpen] = useState(false);
  const [activePage, setActivePage] = useState<string>("");

  const getTheme = () =>
    (Cookies.get("theme") as "dark" | "light" | undefined) || "light";

  useEffect(() => {
    setTheme(getTheme());
    const handleThemeChange = () => setTheme(getTheme());
    window.addEventListener("themeChange", handleThemeChange);
    return () => window.removeEventListener("themeChange", handleThemeChange);
  }, []);

  const isDark = theme === "dark";
  const bgColor = isDark ? "#0d1117" : "#f5f5f5";
  const textColor = isDark ? "#c9d1d9" : "#333";
  const borderColor = isDark ? "#30363d" : "#ddd";
  const linkColor = isDark ? "#58a6ff" : "#0070f3";

  // ✅ Footer link click → modal open
  const openModal = (page: string) => {
    setActivePage(page);
    setModalOpen(true);
  };

  return (
    <>
      {/* ✅ MODAL LOADER */}
      <DynamicPageModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        page={activePage}
        dark={isDark}
      />

      <footer
        style={{
          background: bgColor,
          color: textColor,
          padding: "40px 0",
          marginTop: "50px",
          textAlign: "center",
          borderTop: `1px solid ${borderColor}`,
          transition: "0.3s ease",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "30px",
            marginBottom: "15px",
          }}
        >
          <FooterLink label="About Us" color={linkColor} onClick={() => openModal("about")} />
          <FooterLink label="Blog" color={linkColor} onClick={() => openModal("blog")} />
          <FooterLink label="FAQs" color={linkColor} onClick={() => openModal("faqs")} />
          <FooterLink label="Contact" color={linkColor} onClick={() => openModal("contact")} />
          <FooterLink label="Privacy Policy" color={linkColor} onClick={() => openModal("privacy-policy")} />
          <FooterLink label="Terms & Conditions" color={linkColor} onClick={() => openModal("terms")} />
        </div>

        <p style={{ fontSize: "14px", opacity: 0.8 }}>
          © {new Date().getFullYear()} Shoora Leads. All rights reserved.
        </p>
      </footer>
    </>
  );
};

const FooterLink = ({
  label,
  color,
  onClick,
}: {
  label: string;
  color: string;
  onClick: () => void;
}) => (
  <span
    onClick={onClick}
    style={{
      color,
      cursor: "pointer",
      transition: "0.3s",
    }}
    onMouseEnter={(e) =>
      ((e.target as HTMLElement).style.color =
        color === "#0070f3" ? "#0056b3" : "#79c0ff")
    }
    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = color)}
  >
    {label}
  </span>
);

export default Footer;
