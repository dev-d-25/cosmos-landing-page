"use client";

import { createContext, useContext } from "react";
import { VARIANTS, getVariant, type CopyVariant } from "@/content/copy/variants";

const VariantContext = createContext<CopyVariant>(VARIANTS[0]);


export function VariantProvider({
  variant,
  children,
}: {
  variant: CopyVariant;
  children: React.ReactNode;
}) {
  return (
    <VariantContext.Provider value={variant}>
      {children}
    </VariantContext.Provider>
  );
}

export function useVariant(): CopyVariant {
  return useContext(VariantContext);
}

export { VARIANTS, getVariant };
