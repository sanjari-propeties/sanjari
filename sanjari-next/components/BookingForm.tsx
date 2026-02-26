"use client";

import { useRef, useState, useCallback } from "react";
import emailjs from "@emailjs/browser";
import Toast, { ToastType } from "./Toast";

interface ToastState {
  message: string;
  type: ToastType;
}

export default function BookingForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const closeToast = useCallback(() => setToast(null), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setSending(true);
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setToast({
        type: "success",
        message: "Your site visit request has been sent to Sanjari Properties LLP. We'll be in touch shortly!",
      });
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setToast({
        type: "error",
        message: "Could not send your request. Please try again or call us directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <form ref={formRef} id="booking-form" className="booking-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <input type="text" name="user_name" placeholder="Full Name" required />
        </div>
        <div className="form-row">
          <div className="form-group">
            <input type="tel" name="user_phone" placeholder="Phone Number" required />
          </div>
          <div className="form-group">
            <input type="email" name="user_email" placeholder="Email Address" required />
          </div>
        </div>
        <div className="form-group">
          <input
            type="date"
            name="visit_date"
            placeholder="Select a Date"
            required
            min={new Date().toISOString().split("T")[0]}
            style={{ minHeight: "56px" }}
          />
        </div>
        <div className="form-group">
          <textarea name="message" placeholder="Message" rows={4} />
        </div>
        <button type="submit" className="btn-gold w-100" disabled={sending}>
          {sending ? "Sending..." : "Request Site Visit"}
        </button>
      </form>

      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
    </>
  );
}
