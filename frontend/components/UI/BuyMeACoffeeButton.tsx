"use client";

import React from "react";

interface BuyMeACoffeeButtonProps {
  customText?: string;
  className?: string;
}

export default function BuyMeACoffeeButton({
  customText = "Buy Me a Coffee",
  className = "",
}: BuyMeACoffeeButtonProps) {
  const bmcUrl =
    process.env.NEXT_PUBLIC_BMC_URL || "https://buymeacoffee.com/your_username";

  return (
    <a
      href={bmcUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`home-bmc-button ${className}`}
      aria-label="Support the project on Buy Me a Coffee"
    >
      <span className="home-bmc-icon" aria-hidden="true">
        ☕
      </span>
      <span>{customText}</span>
    </a>
  );
}
