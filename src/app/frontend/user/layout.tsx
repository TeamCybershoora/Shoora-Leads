"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container, Navbar, Nav } from "react-bootstrap";
import { Sun, Moon, Menu, X } from "lucide-react";
import Cookies from "js-cookie";
import "bootstrap/dist/css/bootstrap.min.css";
import ProfileDrawer from "./ProfileDrawer";
import Image from "next/image";
import image from "../../../../public/logo.png";
import Footer from "@/components/footer";
import axios from "axios";
import { m } from "framer-motion";

export default function UserLayout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [animating, setAnimating] = useState(false);
  const [overlayColor, setOverlayColor] = useState("white");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const pathname = usePathname();

  // User details
  const [userName, setUserName] = useState("John Doe");
  const [profileImage, setProfileImage] = useState(
    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
  );

  // Navbar links
  const navLinks = [
    { href: "/frontend/user", label: "Home" },
    { href: "/frontend/user/services", label: "Services" },
    { href: "/frontend/user/cashout", label: "Cashout" },
    { href: "/frontend/user/about", label: "About" },
    { href: "/frontend/user/contact", label: "Contact" },

  ];
  const [innerWidth, setInnerWidth] = useState<number>(typeof window !== "undefined" ? window.innerWidth : 0);

useEffect(() => {
  const handleResize = () => setInnerWidth(window.innerWidth);
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);


  // Fetch user details
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const email = Cookies.get("user_email");
        if (!email) return;
        const res = await axios.post("/api/user/userdetails", { email });
        const user = res.data?.user;
        if (user) {
          setUserName(user.name || "John Doe");
          setProfileImage(
            user.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          );
        }
      } catch (err) {
        console.error("Failed to fetch user:", err);
      }
    };
    fetchUser();
  }, []);

  // Scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Theme
  useEffect(() => {
    const savedTheme = Cookies.get("theme") as "dark" | "light" | undefined;
    if (savedTheme) {
      document.body.classList.add(savedTheme);
      setTheme(savedTheme);
    } else {
      document.body.classList.add("light");
    }
  }, []);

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
      window.dispatchEvent(new Event("themeChange"));
    }, 250);

    setTimeout(() => setAnimating(false), 600);
  };

  return (
    <div
      style={{
        ...styles.wrapper,
        background: theme === "dark" ? "black" : "white",
        color: theme === "dark" ? "white" : "black",
      }}
    >
      {/* Animation overlay */}
      {animating && (
        <div style={styles.overlay}>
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

      {/* Navbar */}
{/* Navbar */}
<Navbar
  expand="lg"
  fixed="top"
  style={{
    ...styles.navbar,
    ...(scrolled ? styles.glassNavbar : {}),
  }}
>
  <Container fluid style={styles.navbarInner}>
    {/* Left: Logo */}
    <div style={styles.left}>
      <Navbar.Brand href="/frontend/user" style={styles.logo}>
        <Image src={image} alt="Logo" width={42} height={42} style={{ borderRadius: "8px" }} />
      </Navbar.Brand>
    </div>

    {/* Center: Nav Links */}
    <div className="d-none d-lg-flex" style={styles.center}>
      <Nav style={styles.navTabs}>
        {navLinks.map((link) => {
          const isActive =
            pathname === link.href ||
            (pathname === "/frontend/user" && link.label === "Home");
          return (
            <Link
              key={link.href}
              href={link.href}
              style={{
                ...styles.navText,
                position: "relative",
                fontWeight: isActive ? "700" : "500",
              }}
            >
              {link.label}
              <span
                style={{
                  position: "absolute",
                  bottom: "-4px",
                  left: 0,
                  width: isActive ? "100%" : "0%",
                  height: "2px",
                  background: "linear-gradient(90deg, #0072ff, #00c6ff)",
                  transition: "width 0.3s ease",
                }}
              />
            </Link>
          );
        })}
      </Nav>
    </div>

    {/* Right: Book Leads + Theme + Profile */}
    <div className="d-none d-lg-flex" style={styles.right}>
      <button
        style={styles.bookBtn}
        onClick={() => (window.location.href = "/frontend/user/leads")}
      >
        Book Leads
      </button>
      <button onClick={toggleTheme} style={styles.iconBtn}>
        {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
      </button>
      <img
        src={profileImage}
        alt="profile"
        style={styles.profileImg}
        onClick={() => setProfileOpen(true)}
      />
    </div>

    {/* Mobile Menu */}
    <div className="d-lg-none" style={styles.right}>
      <button onClick={() => setMenuOpen(true)} style={styles.iconBtn}>
        <Menu size={24} />
      </button>
    </div>
  </Container>
</Navbar>


      {/* Mobile Drawer */}
      <div
        style={{
          ...styles.mobileDrawer,
          right: menuOpen ? 0 : "-100%",
          background: theme === "dark" ? "#111" : "#f9f9f9",
          color: theme === "dark" ? "white" : "black",
        }}
      >
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "3rem" }}>
          <button onClick={() => setMenuOpen(false)} style={styles.iconBtn}>
            <X size={24} />
          </button>
        </div>
        <Nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            marginTop: "1rem",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={styles.navText}
            >
              {link.label}
            </Link>
          ))}
        </Nav>
        <hr style={{ margin: "1.5rem 0" }} />
        <button
          style={styles.bookBtn}
          onClick={() => (window.location.href = "/frontend/user/leads")}
        >
          Book Leads
        </button>
        <button onClick={toggleTheme} style={styles.iconBtn}>
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />} Toggle Theme
        </button>
        <div style={{ display: "flex", justifyContent: "center", marginTop: "1rem" }}>
          <img
            src={profileImage}
            alt="profile"
            style={{ width: 50, height: 50, borderRadius: "50%", cursor: "pointer" }}
            onClick={() => setProfileOpen(true)}
          />
        </div>
      </div>

      {/* Profile Drawer */}
      <ProfileDrawer open={profileOpen} onClose={() => setProfileOpen(false)} theme={theme} />

      <main style={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}

/* ==================== STYLES ==================== */
const styles: any = {
  wrapper: { minHeight: "100vh", transition: "background 0.7s, color 0.7s" },
  overlay: {
    position: "fixed",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1050,
    pointerEvents: "none",
  },
  navGlassLayer: {
  position: "absolute",
  inset: 0,
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(12px)",
  borderBottom: "1px solid rgba(255,255,255,0.15)",
  zIndex: 1,
},

navbar: {
  position: "fixed",
  top: 0,
  width: "100%",
  padding: "0.6rem 1rem",
  background: "transparent",
  transition: "all 0.3s ease",
  zIndex: 10,
},

glassNavbar: {
  background: "transparent", // keep outer transparent
},
navbarInner: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0.5rem 2rem",
  height: "80px",
  width: innerWidth > 768 ? "65%" : "100%",
  margin: "0 auto",
  border: "2px solid rgba(0, 191, 255, 0.6)",
  borderRadius: "12px",
  boxShadow: `
    0 0 10px rgba(0, 191, 255, 0.6),
    0 0 20px rgba(0, 191, 255, 0.4),
    inset 0 0 10px rgba(0, 191, 255, 0.3)
  `,
  backdropFilter: "blur(12px)",
  background: "rgba(10, 10, 20, 0.4)",
  transition: "all 0.3s ease",
},

  left: { display: "flex", alignItems: "center" },
  logo: { display: "flex", alignItems: "center" },
  center: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  navTabs: {
    display: "flex",
    gap: "2rem",
    alignItems: "center",
  },
  navText: {
    background: "linear-gradient(90deg, #0072ff, #00c6ff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontWeight: "600",
    fontSize: "1rem",
    textTransform: "capitalize",
    letterSpacing: "0.5px",
    cursor: "pointer",
    transition: "transform 0.3s ease",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  iconBtn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "inherit",
  },
  profileImg: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    cursor: "pointer",
    border: "2px solid #0072ff",
    objectFit: "cover",
  },
  bookBtn: {
    background: "linear-gradient(90deg, #0072ff, #00c6ff)",
    border: "none",
    color: "white",
    padding: "0.45rem 1rem",
    borderRadius: "50px",
    fontWeight: "600",
    fontSize: "0.95rem",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 10px rgba(0,114,255,0.3)",
  },
  mobileDrawer: {
    position: "fixed",
    top: 0,
    right: 0,
    width: "75%",
    height: "100%",
    zIndex: 2000,
    padding: "1rem",
    transition: "right 0.3s ease-in-out",
    boxShadow: "-4px 0 12px rgba(0,0,0,0.2)",
  },
  main: { paddingTop: "70px", paddingLeft: "1rem", paddingRight: "1rem" },
};
