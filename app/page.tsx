"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import TrustSignals from "@/components/TrustSignals";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

// Load CustomCursor only on the client (uses window/document)
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});

const pageVariants = {
  initial: { opacity: 0, scale: 0.96 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
    },
  },
};

export default function HomePage() {
  return (
    <>
      {/* Custom cursor – client only */}
      <CustomCursor />

      {/* Page transition wrapper */}
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        style={{ transformOrigin: "center top" }}
      >
        {/* Sticky header */}
        <Header />

        <main id="main-content">
          {/* Hero — dual image GSAP reveal */}
          <Hero />

          {/* About / Philosophy */}
          <About />

          {/* Services grid */}
          <Services />

          {/* Trust Signals — dark section */}
          <TrustSignals />

          {/* Booking form */}
          <BookingForm />
        </main>

        {/* Footer + floating WhatsApp */}
        <Footer />
      </motion.div>
    </>
  );
}
