"use client";

import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import React from "react";

const pageMap: any = {
  about: dynamic(() => import("../app/frontend/user/about/page")),
  blog: dynamic(() => import("@/app/frontend/user/pages/blog")),
  faqs: dynamic(() => import("@/app/frontend/user/pages/faqs")),
  contact: dynamic(() => import("@/app/frontend/user/pages/contact")),
  "privacy-policy": dynamic(() =>
    import("@/app/frontend/user/pages/privacy-policy")
  ),
  terms: dynamic(() => import("@/app/frontend/user/pages/terms")),
};

export default function DynamicPageModal({
  open,
  onClose,
  page,
  dark,
}: {
  open: boolean;
  onClose: () => void;
  page: string;
  dark: boolean;
}) {
  if (!open) return null;

  const PageComponent = pageMap[page];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={styles.backdrop}
        onClick={onClose}
      >
        {/* MODAL BODY */}
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="responsive-modal"
          style={{
            ...styles.modal,
            background: dark ? "rgba(18,18,18,0.85)" : "rgba(255,255,255,0.85)",
            border: dark
              ? "1px solid rgba(255,255,255,0.1)"
              : "1px solid rgba(0,0,0,0.1)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* CLOSE BUTTON */}
          <div style={styles.closeBtn} onClick={onClose}>
            ✕
          </div>

          {/* ✅ DYNAMIC CONTENT HERE */}
          <div style={styles.contentWrapper}>
            {PageComponent ? <PageComponent /> : <p>Loading...</p>}
          </div>
        </motion.div>

        {/* ✅ Responsive Styling */}
        <style jsx>{`
          .responsive-modal {
            width: 60%;
          }

          @media (max-width: 768px) {
            .responsive-modal {
              width: 100%;
              border-radius: 12px 12px 0 0;
            }
          }
        `}</style>
      </motion.div>
    </AnimatePresence>
  );
}

/* =====================================
 ✅ INLINE STYLE OBJECTS
===================================== */
const styles: any = {
  backdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    backdropFilter: "blur(6px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-end",
    zIndex: 9999,
  },

  modal: {
    width: "60%",
    height: "99%",
    borderRadius: "18px 18px 0 0",
    padding: "20px",
    overflowY: "auto",
    backdropFilter: "blur(12px)",
    position: "relative",
  },

  closeBtn: {
    position: "absolute",
    right: 15,
    top: 10,
    fontSize: 22,
    cursor: "pointer",
    opacity: 0.6,
  },

  contentWrapper: {
    marginTop: 30,
  },
};
