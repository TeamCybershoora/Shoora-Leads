"use client";

import Overview from "./home/Overview";
import Features from "./home/Features";
import About from "./home/About";
import TeamSpotlight from "./home/TeamSpotlight";
import StatsSection from "./home/StatsSection";

export default function UserHomePage() {
  const stats = [
    { label: "Total Leads Generated", value: 2500 },
    { label: "Successful Leads", value: 1780 },
    { label: "Unsuccessful Leads", value: 720 },
    { label: "Total Revenue Generated (₹)", value: 540000 },
    { label: "Total Cashouts", value: 430 },
  ];

  return (
    <div style={{ padding: "2rem" }}>
      <Overview />
      <StatsSection stats={stats} />
      <TeamSpotlight />
      <Features />
      <About />
    </div>
  );
}
