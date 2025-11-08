"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

const themes = ["light", "dark", "cupcake", "corporate"];
const gradients = ["gradient-1", "gradient-2"];

const ThemeSelector = () => {
  const { theme, setTheme } = useTheme();
  const [bg, setBg] = useState("gradient-1");

  // Load cookies on mount
  useEffect(() => {
    const savedTheme = Cookies.get("theme");
    const savedBg = Cookies.get("bg");

    if (savedTheme) setTheme(savedTheme);
    if (savedBg) setBg(savedBg);

    // Apply bg on body
    if (savedBg) {
      document.body.classList.add(savedBg);
    }
  }, [setTheme]);

  // Apply background change
  useEffect(() => {
    document.body.classList.remove(...gradients);
    document.body.classList.add(bg);
  }, [bg]);

  const handleThemeChange = (t: string) => {
    setTheme(t);
    Cookies.set("theme", t, { expires: 30 });
  };

  const handleBgChange = (g: string) => {
    setBg(g);
    Cookies.set("bg", g, { expires: 30 });
  };

  return (
    <div className="p-4 space-y-4">
      <div>
        <h2 className="font-bold mb-2">Select Theme</h2>
        <div className="flex gap-2">
          {themes.map((t) => (
            <button
              key={t}
              className={`btn btn-sm ${theme === t ? "btn-primary" : "btn-outline"}`}
              onClick={() => handleThemeChange(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-bold mb-2">Select Background</h2>
        <div className="flex gap-2">
          {gradients.map((g) => (
            <div
              key={g}
              className={`w-10 h-10 rounded cursor-pointer border-2 ${
                bg === g ? "border-black" : "border-transparent"
              } ${g}`}
              onClick={() => handleBgChange(g)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;
