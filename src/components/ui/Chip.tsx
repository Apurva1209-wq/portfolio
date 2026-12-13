"use client";

import React from "react";

interface ChipProps {
  label: string;
  icon?: React.ReactNode;
  variant?: "default" | "accent" | "surface";
  className?: string;
}

export function Chip({
  label,
  icon,
  variant = "default",
  className = "",
}: ChipProps) {
  const variantStyles = {
    default:
      "bg-surface border-border text-text hover:border-accent/40 hover:text-accent-ink",
    accent:
      "bg-accent-soft border-accent/30 text-accent-ink font-medium",
    surface:
      "bg-surface-alt border-border/80 text-muted hover:text-text",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="text-accent shrink-0">{icon}</span>}
      <span>{label}</span>
    </span>
  );
}
