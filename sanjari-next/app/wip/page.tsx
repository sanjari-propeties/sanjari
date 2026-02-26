import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteBg from "@/components/SiteBg";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Work In Progress | Sanjari Properties LLP",
  description:
    "Experience the transformation. View the ongoing construction and redevelopment progress of Sanjari Properties LLP's luxury residential projects.",
};

const wipImages = [
  { src: "/images/whatsapp image 2026-02-21 at 11.20.48 pm.jpeg", alt: "Construction Progress" },
  { src: "/images/whatsapp image 2026-02-21 at 11.20.48 pm (1).jpeg", alt: "Construction Progress" },
  { src: "/images/whatsapp image 2026-02-21 at 11.20.48 pm (2).jpeg", alt: "Construction Progress" },
  { src: "/images/whatsapp image 2026-02-21 at 11.20.49 pm.jpeg", alt: "Construction Progress" },
  { src: "/images/whatsapp image 2026-02-21 at 11.20.49 pm (1).jpeg", alt: "Construction Progress" },
  { src: "/images/whatsapp image 2026-02-21 at 11.20.49 pm (2).jpeg", alt: "Construction Progress" },
];

export default function WipPage() {
  return (
    <>
      <SiteBg />
      <Header />
      <ScrollReveal />

      <main style={{ paddingTop: "100px" }}>
        <section className="section-padding">
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              paddingLeft: "40px",
              paddingRight: "40px",
              width: "100%",
              textAlign: "center",
            }}
          >
            <span className="section-subtitle">Excellence in Motion</span>
            <h1 className="section-title">Work In Progress</h1>
            <p
              style={{
                maxWidth: "700px",
                margin: "0 auto 50px",
                color: "var(--color-text-muted)",
              }}
            >
              Witness the meticulous craft and engineering precision as we transform vintage structures into modern
              luxury sanctuaries. Our ongoing projects represent our unwavering commitment to quality and structural
              integrity.
            </p>

            {/* Gallery grid */}
            <div
              className="wip-gallery"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "1.5rem",
                rowGap: "3rem",
              }}
            >
              {wipImages.map((img) => (
                <div key={img.src} className="project-item">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="wip-cta">
              <h3 style={{ fontSize: "2rem", marginBottom: "15px" }}>Interested in an ongoing project?</h3>
              <p style={{ marginBottom: "30px", color: "var(--color-text-muted)" }}>
                Experience the quality and progress firsthand with a guided site visit.
              </p>
              <Link href="/booking" className="btn-gold">
                Book a Site Visit
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
