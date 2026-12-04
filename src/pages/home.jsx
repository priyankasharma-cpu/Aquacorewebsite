import { useEffect, useRef } from "react";
import TopBar from "../components/TopBar";
import Header from "../components/Header";
import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import Services from "../components/Services";
import WhyAquaCore from "../components/WhyAquaCore";
import Process from "../components/Process";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FloatingCall from "../components/FloatingCall";
import "./home.css";

function reportPhoneClick(event) {
  if (!event.target.closest('a[href^="tel:"]')) return;

  window.dataLayer ??= [];
  window.dataLayer.push({ event: "aquacore_call_click" });
}

export default function Home() {
  const page = useRef(null);

  useEffect(() => {
    const elements = page.current.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={page} onClick={reportPhoneClick}>
      <TopBar />
      <Header />
      <FloatingCall />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyAquaCore />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
