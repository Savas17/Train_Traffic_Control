// File: @/components/ui/card.jsx
import React from "react";

// Root Card component
export function Card({ className = "", children, ...props }) {
  return (
    <div
      className={`rounded-2xl border bg-background text-foreground shadow ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

// Card Header
export function CardHeader({ className = "", children, ...props }) {
  return (
    <div className={`border-b px-6 py-4 ${className}`} {...props}>
      {children}
    </div>
  );
}

// Card Title
export function CardTitle({ className = "", children, ...props }) {
  return (
    <h3 className={`text-lg font-semibold leading-none tracking-tight ${className}`} {...props}>
      {children}
    </h3>
  );
}

// Card Content area
export function CardContent({ className = "", children, ...props }) {
  return (
    <div className={`p-6 ${className}`} {...props}>
      {children}
    </div>
  );
}

// Optional Card Footer
export function CardFooter({ className = "", children, ...props }) {
  return (
    <div className={`border-t px-6 py-4 ${className}`} {...props}>
      {children}
    </div>
  );
}
