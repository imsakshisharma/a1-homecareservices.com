"use client";

import { Layers } from "lucide-react";
import { useDesign } from "@/components/shared/DesignContext";

export function PrototypeBar() {
  const { design, setDesign } = useDesign();

  return (
    <div className="bg-[#0B222E] text-white text-xs border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 font-medium text-[#7FE6EE]">
            <Layers className="w-3.5 h-3.5" />
            Design Preview
          </span>
          <span className="text-white/80 hidden sm:inline">
            Active Concept:{" "}
            <strong className="text-white">
              {design === "A"
                ? "Design A (Editorial Harbor)"
                : "Design B (Sunlit Care Hub)"}
            </strong>
          </span>
        </div>

        <div
          role="group"
          aria-label="Design Version Toggle"
          className="inline-flex items-center rounded-lg bg-white/10 p-0.5 border border-white/15"
        >
          <button
            type="button"
            onClick={() => setDesign("A")}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              design === "A"
                ? "bg-[#FF7F32] text-white shadow-sm"
                : "text-white/80 hover:text-white"
            }`}
          >
            Design A
          </button>
          <button
            type="button"
            onClick={() => setDesign("B")}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              design === "B"
                ? "bg-[#00C1CF] text-[#012936] shadow-sm font-bold"
                : "text-white/80 hover:text-white"
            }`}
          >
            Design B
          </button>
        </div>
      </div>
    </div>
  );
}
