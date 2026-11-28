"use client";

import React, { useCallback, useEffect, useState } from "react";

const UPI_ID = process.env.NEXT_PUBLIC_UPI_ID || "yourname@upi";
const UPI_NAME = process.env.NEXT_PUBLIC_UPI_NAME || "Mars Rover Dev";

function buildUpiLink(amount?: number) {
  const params = new URLSearchParams({
    pa: UPI_ID,
    pn: UPI_NAME,
    cu: "INR",
  });
  if (amount) params.set("am", String(amount));
  return `upi://pay?${params.toString()}`;
}

const AMOUNTS = [49, 99, 199];

export default function SupportUpiButton({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = useCallback(() => {
    navigator.clipboard.writeText(UPI_ID).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`home-bmc-button ${className}`}
        aria-label="Buy Me a Coffee"
      >
        <span className="home-bmc-icon" aria-hidden="true">☕</span>
        <span>Buy Me a Coffee</span>
      </button>

      {open && (
        <div className="upi-modal-backdrop" onClick={() => setOpen(false)}>
          <div className="upi-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="upi-modal-close"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>

            <h3 className="upi-modal-title">Buy Me a Coffee ☕</h3>
            <p className="upi-modal-subtitle">
              Scan the QR code or tap an amount to pay via any UPI app.
            </p>

            <div className="upi-id-row">
              <code className="upi-id">{UPI_ID}</code>
              <button type="button" className="upi-copy-btn" onClick={copy}>
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>

            <div className="upi-amounts">
              {AMOUNTS.map((amt) => (
                <a
                  key={amt}
                  href={buildUpiLink(amt)}
                  className="upi-amount-btn"
                  aria-label={`Pay ₹${amt}`}
                >
                  ₹{amt}
                </a>
              ))}
              <a href={buildUpiLink()} className="upi-amount-btn upi-amount-btn--custom">
                Custom
              </a>
            </div>

            <p className="upi-modal-note">
              Works with Google Pay, PhonePe, Paytm, and all UPI apps.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
