"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import "@/styles/globals.css";

export default function LandingPage() {
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const email = Cookies.get("user_email");
      try {
        if (!email) {
          setTimeout(() => router.push("/frontend/auth/login"), 3000);
          return;
        }

        const res = await axios.post("/api/user/userdetails", { email });
        const role = res.data.user.role;

        setTimeout(() => {
          if (role === "admin") router.push("/frontend/admin");
          else if (role === "superadmin") router.push("/frontend/superadmin");
          else router.push("/frontend/user");
        }, 3000);
      } catch {
        setTimeout(() => router.push("/frontend/auth/login"), 3000);
      }
    };
    checkUser();
  }, [router]);

  const text = "SHOORA LEADS";
  const directions = [
    { x: 50, y: -150 },
    { x: 50, y: 150 },
    { x: -150, y: 0 },
    { x: 150, y: 50 },
    { x: -100, y: -100 },
    { x: 100, y: 100 },
    { x: -100, y: 100 },
    { x: -150, y: 0 },
    { x: 150, y: -150 },
    { x: -100, y: -100 },
    { x: 100, y: 100 },
  ];

  const letterVariants = {
    hidden: (i: number) => ({
      opacity: 0,
      x: directions[i % directions.length].x,
      y: directions[i % directions.length].y,
      scale: 0.3,
      rotate: Math.random() * 40 - 20,
    }),
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      transition: {
        delay: i * 0.15,
        type: "spring" as const,
        stiffness: 600,
        damping: 14,
      },
    }),
  };

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes goldShine {
          0% { background-position: -200%; }
          100% { background-position: 200%; }
        }

        .gold-text {
  font-family: 'ParalucentCond-DemiBold', sans-serif;
  font-size: 5rem;
  background: linear-gradient(90deg, #caa400, #ffd700, #ffb800, #ffd700, #caa400);
  background-size: 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: goldShine 2.5s linear infinite;
  text-shadow: 0 0 25px rgba(255, 215, 0, 0.4);
  letter-spacing: 5px;
  display: inline-block;
}

      `}</style>

      {/* ✨ Main Logo Animation */}
      <motion.div
        style={styles.textContainer}
        initial={{ opacity: 1, scale: 1 }}
        animate={{
          scale: [1, 1.1, 1.3, 8],
          opacity: [1, 1, 1, 0],
        }}
        transition={{
          duration: 3.5,
          ease: "easeInOut",
          times: [0, 0.3, 0.6, 1],
        }}
      >
        {text.split("").map((char, i) => (
          <motion.span key={i}
  className="gold-text"
  custom={i}
  variants={letterVariants}
  initial="hidden"
  animate="visible"
>
  {char}
</motion.span>
        ))}
      </motion.div>

      {/* Tagline */}
      <motion.p
        style={styles.tagline}
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: [0, 1, 0],
          y: [20, 0, -10],
        }}
        transition={{ duration: 3.5, times: [0, 0.4, 1] }}
      >
        Connecting Smart Leads Seamlessly...
      </motion.p>

      {/* Subtle Glow */}
      <motion.div
        style={styles.glow}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.2, 0.5, 0.8, 0] }}
        transition={{ duration: 3.5 }}
      />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    backgroundColor: "black",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
  },
  textContainer: {
    display: "flex",
    gap: "0.6rem",
    zIndex: 2,
  },
  tagline: {
    color: "#bbb",
    fontSize: "1.1rem",
    marginTop: "1.5rem",
    letterSpacing: "1px",
    zIndex: 2,
  },
  glow: {
    position: "absolute",
    width: "120%",
    height: "120%",
    top: 0,
    left: 0,
    background:
      "radial-gradient(circle at center, rgba(255,215,0,0.25) 10%, rgba(0,0,0,1) 80%)",
    zIndex: 1,
  },
};
