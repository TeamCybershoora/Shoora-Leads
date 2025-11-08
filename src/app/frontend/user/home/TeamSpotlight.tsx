"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const TEAM = [
  {
    id: 1,
    name: "Nishant Mogha",
    role: "Founder of Cybershoora",
    bio: "Visionary behind Cybershoora with deep expertise in leadership and cybersecurity.",
    skills: ["Leadership", "Strategy", "Cybersecurity"],
    img: "/teamimages/avtar.jpeg",
  },
  {
    id: 2,
    name: "Somay Sharma",
    role: "Cybersecurity Expert",
    bio: "Penetration tester & threat analysis specialist.",
    skills: ["PenTest", "Threat Hunting"],
    img: "/teamimages/avtar.jpeg",
  },
  {
    id: 3,
    name: "Vikash",
    role: "Digital Marketing & SEO",
    bio: "Expert in growth, traffic, and SEO optimization.",
    skills: ["SEO", "Content", "PPC"],
    img: "/teamimages/avtar.jpeg",
  },
  {
    id: 4,
    name: "Kanan",
    role: "Graphics UI/UX Designer",
    bio: "UI designer passionate about visuals and motion.",
    skills: ["Figma", "Illustration", "Motion"],
    img: "/teamimages/avtar.jpeg",
  },
  {
    id: 5,
    name: "Kishu",
    role: "Graphics UI/UX Designer",
    bio: "Branding & UI specialist.",
    skills: ["Figma", "Illustration"],
    img: "/teamimages/avtar.jpeg",
  },
  {
    id: 6,
    name: "Tushar Kumar",
    role: "Backend Lead",
    bio: "Handles API, DB, DevOps & scaling.",
    skills: ["Node", "MongoDB", "DevOps"],
    img: "/teamimages/avtar.jpeg",
  },
];

export default function TeamSpotlight() {
  const [index, setIndex] = useState(0);

  // Auto-slide every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % TEAM.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getPosition = (i: number) => {
    if (i === index) return "active";
    if (i === (index - 1 + TEAM.length) % TEAM.length) return "left";
    if (i === (index + 1) % TEAM.length) return "right";
    return "hidden";
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "#0b0b0b",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <h1 style={{ fontWeight: 800, fontSize: 40, marginBottom: 8, color: "#0072ff" }}>
        Team Spotlight
      </h1>
      <p style={{ opacity: 0.7, marginBottom: 40 }}>
        Meet our talented professionals who bring your vision to life.
      </p>

      <div
        style={{
          position: "relative",
          width: "85%",
          height: 480,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "visible",
        }}
      >
        {TEAM.map((m, i) => {
          const pos = getPosition(i);
          const isActive = pos === "active";
          return (
            <div
              key={m.id}
              style={{
                position: "absolute",
                transition: "all 0.9s ease-in-out",
                width: isActive ? 380 : 290,
                height: isActive ? 440 : 400,
                transform:
                  pos === "active"
                    ? "translateX(0) scale(1)"
                    : pos === "left"
                    ? "translateX(-330px) scale(0.85)"
                    : pos === "right"
                    ? "translateX(330px) scale(0.85)"
                    : "translateX(0) scale(0.7)",
                opacity: pos === "hidden" ? 0 : isActive ? 1 : 0.6,
                zIndex: isActive ? 10 : 5,
                borderRadius: 30,
                overflow: "hidden",
                background: "#111",
                boxShadow: isActive
                  ? "0 0 35px rgba(0,234,255,0.6)"
                  : "0 0 10px rgba(255,255,255,0.1)",
                textAlign: "center",
              }}
            >
              <Image
                src={m.img}
                alt={m.name}
                width={400}
                height={400}
                style={{
                  width: "100%",
                  height: isActive ? "60%" : "75%", // 👈 smaller height for active
                  objectFit: "cover",
                  transition: "height 0.6s ease",
                }}
              />

              {isActive ? (
                <div style={{ padding: 18 }}>
                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: 22,
                      color: "#00eaff",
                      marginBottom: 4,
                    }}
                  >
                    {m.name}
                  </h3>
                  <p style={{ opacity: 0.8, fontSize: 16, marginBottom: 6 }}>
                    {m.role}
                  </p>
                  <p
                    style={{
                      fontSize: 14,
                      opacity: 0.7,
                      marginTop: 6,
                      lineHeight: 1.4,
                    }}
                  >
                    {m.bio}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap",
                      marginTop: 12,
                      justifyContent: "center",
                    }}
                  >
                    {m.skills.map((s) => (
                      <span
                        key={s}
                        style={{
                          background: "rgba(255,255,255,0.1)",
                          borderRadius: 12,
                          padding: "5px 12px",
                          fontSize: 12,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ padding: 15 }}>
                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: 18,
                      marginTop: 6,
                      color: "#fff",
                    }}
                  >
                    {m.name}
                  </h3>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
