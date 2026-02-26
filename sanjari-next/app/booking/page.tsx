import type { Metadata } from "next";
import SiteBg from "@/components/SiteBg";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book a Site Visit | Sanjari Properties LLP",
  description:
    "Book a site visit with Sanjari Properties LLP. Explore our luxury building redevelopment and modern residential projects in Mumbai.",
};

export default function BookingPage() {
  return (
    <>
      <SiteBg />
      <Header />

      <main style={{ paddingTop: "100px" }}>
        <section
          id="booking"
          className="section-padding bg-dark-section text-light-section"
          style={{ padding: 0 }}
        >
          <div className="booking-container-full">
            {/* Info side */}
            <div className="booking-info">
              <h2 className="section-title color-gold">Visit Your Future Home</h2>
              <p style={{ color: "var(--color-secondary)" }}>
                Schedule a private site visit at any of our project locations. Experience the Sanjari standard of
                luxury in person.
              </p>
              <ul className="visit-perks">
                <li>✓ Guided tour of the site</li>
                <li>✓ Detailed project explanation</li>
                <li>✓ Flexible scheduling</li>
                <li>✓ On-site consultation</li>
              </ul>
            </div>

            {/* Form side */}
            <div className="booking-form-wrapper">
              <BookingForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
