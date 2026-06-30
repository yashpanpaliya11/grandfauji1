/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Loader } from "./components/Loader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SpecialDishes } from "./components/SpecialDishes";
import { Gallery } from "./components/Gallery";
import { Reviews } from "./components/Reviews";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { VisitSection } from "./components/VisitSection";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { AssetDashboard } from "./components/AssetDashboard";
import { VideoIntro } from "./components/VideoIntro";
import { AnimatePresence, motion, useScroll } from "framer-motion";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showVideoIntro, setShowVideoIntro] = useState(false);
  const [isAdminView, setIsAdminView] = useState(window.location.hash === "#/admin/assets");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminView(window.location.hash === "#/admin/assets");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  useEffect(() => {
    // Only init Lenis smooth scroll for landing page
    if (isAdminView) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isAdminView]);

  return (
    <div className="bg-background min-h-screen text-primary-text font-sans antialiased selection:bg-accent selection:text-white">
      {!isAdminView && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-accent z-[100] origin-left"
          style={{ scaleX: scrollYProgress }}
        />
      )}
      
      {isAdminView ? (
        <AssetDashboard />
      ) : (
        <>
          <AnimatePresence mode="wait">
            {loading && <Loader onComplete={() => { setLoading(false); setShowVideoIntro(true); }} />}
          </AnimatePresence>

          <AnimatePresence>
            {showVideoIntro && (
              <VideoIntro onComplete={() => setShowVideoIntro(false)} />
            )}
          </AnimatePresence>

          {!loading && !showVideoIntro && (
            <>
              <Navbar />
              <main>
                <Hero />
                <SpecialDishes />
                <Gallery />
                <Reviews />
                <WhyChooseUs />
                <VisitSection />
              </main>
              <WhatsAppButton />
              <Footer />
            </>
          )}
        </>
      )}
    </div>
  );
}
