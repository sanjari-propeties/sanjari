"use client";

import { useState } from "react";
import Image from "next/image";

const projects = [
  { src: "/images/house1.jpg", alt: "Exterior", category: "exterior" },
  { src: "/images/interior_1.jpeg", alt: "Kitchen", category: "interior" },
  { src: "/images/house3.jpg", alt: "Bedroom", category: "interior" },
  { src: "/images/interior_2.jpeg", alt: "Lobby", category: "lobby" },
  { src: "/images/sanjari_4.jpeg", alt: "Bathroom", category: "interior" },
];

const tabs = [
  { label: "All", filter: "all" },
  { label: "Exterior", filter: "exterior" },
  { label: "Interior", filter: "interior" },
  { label: "Lobby", filter: "lobby" },
];

export default function ProjectsGallery() {
  const [active, setActive] = useState("all");

  const filtered = projects.filter(
    (p) => active === "all" || p.category === active
  );

  return (
    <>
      <div className="gallery-tabs" style={{ display: "flex", justifyContent: "center", gap: "2rem", marginBottom: "40px" }}>
        {tabs.map((tab) => (
          <button
            key={tab.filter}
            className={`tab-btn ${active === tab.filter ? "active" : ""}`}
            onClick={() => setActive(tab.filter)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {filtered.map((item) => (
          <div key={item.src} className="project-item">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        ))}
      </div>
    </>
  );
}
