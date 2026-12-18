"use client";

import React from "react";
import { Download, Printer } from "lucide-react";

export function PrintCvButton() {
  return (
    <div className="inline-flex items-center gap-2">
      <a
        href="/CV_Putra_Dharma.pdf"
        download="CV_Putra_Dharma_Prajna_Adhitthana_Bun.pdf"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#1B4D7A] text-white hover:bg-[#153d62] transition-colors"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Download PDF</span>
      </a>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
      >
        <Printer className="w-3.5 h-3.5" />
        <span>Print</span>
      </button>
    </div>
  );
}
