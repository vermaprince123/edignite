"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Programmes } from "@/components/sections/programmes";
import { PastEvents } from "@/components/sections/past-events";

export default function ProgramsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 pt-16">
        <Programmes />
        <PastEvents />
      </main>
      <Footer />
    </div>
  );
}
