"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import BookingModal from "@/components/BookingModal";

export default function PackageBookButton({
  title,
  route,
  label = "Book This Package",
}: {
  title: string;
  route: string;
  label?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="bg-anand-gradient inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-bold text-white shadow-lg transition cursor-pointer"
      >
        <span>{label}</span>
        <ArrowRight className="h-4 w-4" />
      </button>

      <BookingModal
        open={open}
        onClose={() => setOpen(false)}
        defaultServiceType="Tour Package"
        defaultItemTitle={title}
        defaultTo={route}
        defaultVehicle="Innova Crysta (7+1)"
      />
    </>
  );
}
