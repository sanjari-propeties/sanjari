import Image from "next/image";
import Link from "next/link";
import SiteBg from "@/components/SiteBg";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectsGallery from "@/components/ProjectsGallery";
import VideoSection from "@/components/VideoSection";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  {
    icon: "🏗️",
    title: "Building Redevelopment",
    desc: "Transforming old buildings into state-of-the-art modern residential spaces with structural integrity and luxury finishes.",
  },
  {
    icon: "🏠",
    title: "Luxury Construction",
    desc: "High-end residential construction focusing on premium materials, modern designs, and impeccable craftsmanship.",
  },
  {
    icon: "🗺️",
    title: "Land Development",
    desc: "Acquiring and developing land for residential projects that maximize value and community well-being.",
  },
  {
    icon: "📐",
    title: "Architectural Planning",
    desc: "Collaborating with world-class architects to design functional, beautiful, and sustainable living environments.",
  },
  {
    icon: "📋",
    title: "Project Management",
    desc: "Comprehensive end-to-end management ensures projects are delivered on time, within budget, and to our exacting standards.",
  },
];

export default function Home() {
  return (
    <>
      <SiteBg />
      <Header isHomePage />
      <ScrollReveal />

      <main>
        {/* ── Hero ── */}
        <section id="home" className="hero">
          <div className="hero-overlay" />
          <div
            className="relative z-10 text-white"
            style={{ maxWidth: "1200px", margin: "0 auto", paddingLeft: "40px", paddingRight: "40px", width: "100%", textAlign: "center" }}
          >
            <h1 className="fade-in">
              Redefining Urban Living <br />
              <span>with Excellence</span>
            </h1>
            <p className="fade-in-delayed">Transforming vintage landscapes into modern luxury sanctuaries.</p>
            <div className="hero-btns fade-in-delayed" style={{ display: "flex", gap: "1.5rem", justifyContent: "center", alignItems: "flex-start" }}>
              <Link href="#projects" className="btn-primary">View Projects</Link>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "15px" }}>
                <Link href="/booking" className="btn-secondary">Book a Visit</Link>
                <Link href="/wip" className="btn-mini">View Progress</Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── About ── */}
        <section id="about" className="section-padding">
          <div style={{ maxWidth: "800px", margin: "0 auto", paddingLeft: "40px", paddingRight: "40px", textAlign: "center" }}>
            <div className="about-text">
              <span className="section-subtitle">Our Heritage</span>
              <h2 className="section-title">Building More Than Homes — We Rebuild Communities</h2>
              <p style={{ color: "var(--color-text-muted)" }}>
                At Sanjari Properties LLP, we redevelop entire buildings with a vision to create modern, secure, and
                welcoming spaces. Our focus is not just construction, but creating happy families and strong communities
                that feel like home.
              </p>
            </div>
          </div>

          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              paddingLeft: "40px",
              paddingRight: "40px",
              width: "100%",
            }}
          >
            <div
              style={{
                padding: "60px 0",
                borderTop: "1px solid rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div style={{ textAlign: "center", marginBottom: "50px", width: "100%" }}>
                <span className="section-subtitle">Leadership</span>
                <h2 className="section-title">Management Team</h2>
              </div>

              <div style={{ display: "flex", justifyContent: "center", gap: "4rem", margin: "0 0 3rem", flexWrap: "wrap" }}>
                {[
                  { initials: "ID", name: "Irfan Dayatar", role: "Managing Partner" },
                  { initials: "YC", name: "Yasin Chotaliya", role: "Operations Partner" },
                ].map((p) => (
                  <div key={p.initials} className="partner-card">
                    <div className="partner-avatar">{p.initials}</div>
                    <div>
                      <strong style={{ display: "block", fontSize: "1.2rem", color: "var(--color-primary)", marginBottom: "2px" }}>
                        {p.name}
                      </strong>
                      <span style={{ fontSize: "0.95rem", color: "var(--color-text-muted)", fontWeight: 500 }}>
                        {p.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: "30px", display: "flex", justifyContent: "center", width: "100%" }}>
                <Image
                  src="/images/vvmc.jpeg"
                  alt="VVMC Approval"
                  width={1000}
                  height={600}
                  className="banner-img"
                  style={{ maxWidth: "1000px", width: "100%", height: "auto" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Services ── */}
        <section id="services" className="section-padding bg-light-section">
          <div style={{ maxWidth: "1200px", margin: "0 auto", paddingLeft: "40px", paddingRight: "40px", width: "100%" }}>
            <div style={{ marginBottom: "50px", textAlign: "center" }}>
              <span className="section-subtitle">What We Do</span>
              <h2 className="section-title">Our Expertise</h2>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "2.5rem",
              }}
            >
              {services.map((s) => (
                <div key={s.title} className="service-card">
                  <div style={{ fontSize: "2.5rem", marginBottom: "20px" }}>{s.icon}</div>
                  <h3 style={{ marginBottom: "15px" }}>{s.title}</h3>
                  <p style={{ fontSize: "0.95rem", color: "var(--color-text-muted)" }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Projects ── */}
        <section id="projects" className="section-padding">
          <div style={{ maxWidth: "1200px", margin: "0 auto", paddingLeft: "40px", paddingRight: "40px", width: "100%" }}>
            <div style={{ marginBottom: "50px", textAlign: "center" }}>
              <span className="section-subtitle">Portfolio</span>
              <h2 className="section-title">Signature Developments</h2>
            </div>

            <ProjectsGallery />
          </div>

          <VideoSection />

          <div style={{ maxWidth: "1200px", margin: "0 auto", paddingLeft: "40px", paddingRight: "40px", width: "100%" }}>
            <div className="brochure-section">
              <div style={{ fontSize: "3rem", marginBottom: "20px" }}>📄</div>
              <h3 style={{ marginBottom: "15px" }}>Request Project Portfolio</h3>
              <p style={{ marginBottom: "30px", color: "var(--color-text-muted)" }}>
                Download our comprehensive brochure including floor plans and high-resolution renders.
              </p>
              <a href="/Sanjari_Investor_Brochure.pdf" download="Sanjari_Investor_Brochure.pdf" className="btn-gold">
                Download Brochure (PDF)
              </a>
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="section-padding">
          <div style={{ maxWidth: "1200px", margin: "0 auto", paddingLeft: "40px", paddingRight: "40px", width: "100%" }}>
            <div style={{ textAlign: "center", marginBottom: "50px" }}>
              <h2 className="section-title">Get In Touch</h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "2rem",
                marginBottom: "50px",
              }}
            >
              {[
                {
                  icon: "📍",
                  title: "Our Location",
                  lines: ["Sai Nagar, Vasai West 401202, Mumbai"],
                },
                {
                  icon: "📞",
                  title: "Phone",
                  lines: ["+91 91129 49292", "+91 99508 95504"],
                },
                {
                  icon: "✉️",
                  title: "Email",
                  lines: ["sanjaripropertiesllp@gmail.com"],
                },
              ].map((m) => (
                <div key={m.title} className="method-item" style={{ justifyContent: "center" }}>
                  <div className="method-icon">{m.icon}</div>
                  <div>
                    <h4 style={{ marginBottom: "5px" }}>{m.title}</h4>
                    {m.lines.map((l) => (
                      <p key={l} style={{ color: "var(--color-text-muted)" }}>{l}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-map-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d564.4499953568024!2d72.82524436727509!3d19.381120916488783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7aebfa5aa8363%3A0x243be1ecf3d3d06!2sSANJARI%20PROPERTIES%20LLP!5e0!3m2!1sen!2sin!4v1771686159603!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
