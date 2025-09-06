// File: @/components/ui/badge.jsx
import React from "react";

const VARIANT_STYLES = {
  default: "bg-gray-100 text-gray-800",
  destructive: "bg-red-500 text-white",
  warning: "bg-yellow-400 text-black",
  success: "bg-green-500 text-white",
  // Add more variants as needed
};

export function Badge({ variant = "default", className = "", children, ...props }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
        VARIANT_STYLES[variant] || VARIANT_STYLES.default
      } ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
