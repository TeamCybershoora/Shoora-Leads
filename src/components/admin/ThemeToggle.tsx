"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // ✅ Check localStorage / cookies / system on load
  useEffect(() => {
    const storedTheme =
      (localStorage.getItem("theme") as "light" | "dark" | null) ||
      (Cookies.get("theme") as "light" | "dark" | null);

    if (storedTheme) {
      setTheme(storedTheme);
      document.documentElement.classList.toggle("dark", storedTheme === "dark");
    } else {
      // optional: detect system preference
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const defaultTheme = prefersDark ? "dark" : "light";
      setTheme(defaultTheme);
      document.documentElement.classList.toggle("dark", prefersDark);
    }
  }, []);

  // ✅ Toggle and store in both localStorage & cookies
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);

    // store in both
    localStorage.setItem("theme", newTheme);
    Cookies.set("theme", newTheme, { expires: 30 }); // store for 30 days

    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 rounded-md border text-sm"
    >
      {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
