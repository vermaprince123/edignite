"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { HeroBanner } from "@/components/sections/hero-banner";
import { About } from "@/components/sections/about";
import { Programmes } from "@/components/sections/programmes";
import { Initiatives } from "@/components/sections/initiatives";
import { Impact } from "@/components/sections/impact";
import { Testimonials } from "@/components/sections/testimonials";
import { Gallery } from "@/components/sections/gallery";
import { Events } from "@/components/sections/events";
import { Blog } from "@/components/sections/blog";
import { Volunteer } from "@/components/sections/volunteer";
import { Contact } from "@/components/sections/contact";
import { FloatingVolunteerCTA } from "@/components/floating-volunteer-cta";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        {/* <HeroBanner /> */}
<About />
        <Programmes />
        <Initiatives />
        <Impact />
        <Testimonials />
        <Gallery />
        {/* <Events />  */} {/* TODO: Uncomment after dynamic implementation of events section */}
        {/* <Blog /> */} {/* TODO: Uncomment when real stories are added */}
        <Volunteer />
        <Contact />
      </main>
      <Footer />
      <FloatingVolunteerCTA />
    </div>
  );
}

