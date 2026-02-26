"use client";

import { useEffect } from "react";

export type ToastType = "success" | "error";

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type, onClose, duration = 4000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const isSuccess = type === "success";

  return (
    <div
      style={{
        position: "fixed",
        bottom: "32px",
        right: "32px",
        zIndex: 9999,
        display: "flex",
        alignItems: "flex-start",
        gap: "14px",
        padding: "18px 22px",
        minWidth: "320px",
        maxWidth: "420px",
        background: isSuccess ? "#1a1a1a" : "#1a1a1a",
        borderLeft: `4px solid ${isSuccess ? "var(--color-accent)" : "#e05252"}`,
        boxShadow: "0 8px 40px rgba(0,0,0,0.25)",
        animation: "toastSlideIn 0.35s cubic-bezier(0.23,1,0.32,1)",
      }}
    >
      {/* Icon */}
      <span style={{ fontSize: "1.4rem", lineHeight: 1, marginTop: "2px", flexShrink: 0 }}>
        {isSuccess ? "✓" : "✕"}
      </span>

      {/* Text */}
      <div style={{ flex: 1 }}>
        <p
          style={{
            margin: 0,
            color: isSuccess ? "var(--color-accent)" : "#e05252",
            fontWeight: 600,
            fontSize: "0.9rem",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            marginBottom: "4px",
          }}
        >
          {isSuccess ? "Request Sent!" : "Something went wrong"}
        </p>
        <p style={{ margin: 0, color: "rgba(252,251,250,0.8)", fontSize: "0.88rem", lineHeight: 1.5 }}>
          {message}
        </p>
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          background: "none",
          border: "none",
          color: "rgba(252,251,250,0.4)",
          cursor: "pointer",
          fontSize: "1.1rem",
          lineHeight: 1,
          padding: "2px",
          flexShrink: 0,
          transition: "color 0.2s",
        }}
        onMouseEnter={e => (e.currentTarget.style.color = "rgba(252,251,250,0.9)")}
        onMouseLeave={e => (e.currentTarget.style.color = "rgba(252,251,250,0.4)")}
        aria-label="Dismiss"
      >
        ✕
      </button>
    </div>
  );
}
