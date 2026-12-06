"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { MobileDock } from "@/components/layout/MobileDock";
import { PointerFX } from "@/components/layout/PointerFX";

/** Shared visual frame for the public-facing club website. */
export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <MobileDock />
      <PointerFX />
    </MotionProvider>
  );
}
