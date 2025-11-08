"use client";

import { motion, AnimatePresence } from "framer-motion";
import React from "react";
import Cookies from "js-cookie";

interface SlidePageWrapperProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function SlidePageWrapper({
  open,
  onClose,
  children,
}: SlidePageWrapperProps) {
  // 👇 get theme from cookies (fallback = light)
  const savedTheme = (Cookies.get("theme") as "dark" | "light") || "light";

  // 👇 background + text color according to theme
  const backgroundColor = savedTheme === "dark" ? "#111" : "#fff";
  const textColor = savedTheme === "dark" ? "#f1f1f1" : "#000";
  const overlayColor =
    savedTheme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.4)";

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: overlayColor,
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
          zIndex: 1998,
        }}
      />

      {/* Slide Page */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="slidePage"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              width:
                typeof window !== "undefined" && window.innerWidth > 768
                  ? "30%"
                  : "100%",
              height: "100%",
              background: backgroundColor,
              color: textColor,
              zIndex: 2000,
              boxShadow: "-2px 0 8px rgba(0,0,0,0.25)",
              padding: "1rem",
              overflowY: "auto",
              transition: "background 0.3s ease, color 0.3s ease",
            }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
