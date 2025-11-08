"use client";

import Link from "next/link";

export default function TopNav({
  onToggleTheme,
  theme,
}: {
  onToggleTheme: () => void;
  theme: "light" | "dark";
}) {
  return (
    <nav className="w-full flex items-center justify-between px-6 py-3 shadow-md bg-gray-100 dark:bg-gray-900">
      <Link href="/" className="font-bold text-lg">
        CSLeads
      </Link>

      <div className="flex gap-4 items-center">
        <Link href="/user">User</Link>
        <Link href="/admin">Admin</Link>
        <Link href="/superadmin">SuperAdmin</Link>

        <button
          onClick={onToggleTheme}
          className="ml-4 px-3 py-1 rounded-md border"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </nav>
  );
}
