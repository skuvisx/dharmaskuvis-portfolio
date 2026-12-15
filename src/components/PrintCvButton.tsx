"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintCvButton() {
  return (
    <button
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#111827] text-white hover:bg-[#1f2937] transition-colors cursor-pointer"
    >
      <Printer className="w-3.5 h-3.5" />
      <span>Download / Print PDF</span>
    </button>
  );
}
