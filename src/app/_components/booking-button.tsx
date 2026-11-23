"use client";

import { CalendarDays } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/features/site-content/site-config";
import { openBookingModal } from "./booking-modal";
import { buttonStyles } from "./page-components";

export function BookingButton({
  children = siteConfig.booking.label,
  topic,
  variant = "primary",
  className = "",
  icon = true,
}: {
  children?: ReactNode;
  topic?: string;
  variant?: keyof typeof buttonStyles;
  className?: string;
  icon?: boolean;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openBookingModal({ topic })}
      className={`${buttonStyles[variant]} ${className}`}
    >
      {icon && <CalendarDays aria-hidden="true" className="size-4" />}
      {children}
    </button>
  );
}
