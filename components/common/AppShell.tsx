"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Header, Footer, BackToTop, AdmissionModal, CookieConsent } from "@/components/common";
import { SmoothScroll, CustomCursor } from "@/components/animations";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAiWorkspace = pathname?.startsWith("/ai-assistant");

  if (isAiWorkspace) {
    return <>{children}</>;
  }

  return (
    <>
      <CustomCursor />
      <SmoothScroll>
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <BackToTop />
        <AdmissionModal />
        <CookieConsent />
      </SmoothScroll>
    </>
  );
}

export default AppShell;
