"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Initiatives } from "@/components/sections/initiatives";

export default function InitiativesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 pt-16">
        <Initiatives />
      </main>
      <Footer />
    </div>
  );
}
