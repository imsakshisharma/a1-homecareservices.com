"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type DesignMode = "A" | "B";

interface DesignContextValue {
  design: DesignMode;
  setDesign: (mode: DesignMode) => void;
  toggleDesign: () => void;
  largeText: boolean;
  setLargeText: React.Dispatch<React.SetStateAction<boolean>>;
}

const DesignContext = createContext<DesignContextValue | undefined>(undefined);

export function DesignProvider({ children }: { children: React.ReactNode }) {
  const [design, setDesignState] = useState<DesignMode>("B");
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramDesign = params.get("design")?.toUpperCase();
    if (paramDesign === "A" || paramDesign === "B") {
      setDesignState(paramDesign);
      window.localStorage.setItem("a1_design_mode_v2", paramDesign);
      return;
    }
    const saved = window.localStorage.getItem("a1_design_mode_v2");
    if (saved === "A" || saved === "B") {
      setDesignState(saved);
    }
  }, []);

  const setDesign = (mode: DesignMode) => {
    setDesignState(mode);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("a1_design_mode_v2", mode);
    }
  };

  const toggleDesign = () => {
    setDesign(design === "A" ? "B" : "A");
  };

  return (
    <DesignContext.Provider
      value={{ design, setDesign, toggleDesign, largeText, setLargeText }}
    >
      {children}
    </DesignContext.Provider>
  );
}

export function useDesign() {
  const ctx = useContext(DesignContext);
  if (!ctx) {
    throw new Error("useDesign must be used within a DesignProvider");
  }
  return ctx;
}
