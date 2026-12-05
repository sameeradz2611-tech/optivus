"use client";

import "aos/dist/aos.css";
import { useEffect } from "react";
import AOS from "aos";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Environment from "@/components/sections/Environment";
import Sectors from "@/components/sections/Sectors";
import Technologies from "@/components/sections/Technologies";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
import Faq from "@/components/sections/Faq";
import Footer from "@/components/sections/Footer";

export default function Home() {
  useEffect(() => {
    AOS.init({ once: true, duration: 1000, easing: "ease-out-cubic", offset: 60 });
  }, []);

  return (
    <main>
      <Navbar />
      <Hero />
      <Environment />
      <Sectors />
      <Technologies />
      <Process />
      <Testimonials />
      <Blog />
      <Faq />
      <Footer />
    </main>
  );
}
