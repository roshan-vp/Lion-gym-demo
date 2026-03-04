import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsStrip from "./components/StatsStrip";
import Ticker from "./components/Ticker";
import About from "./components/About";
import Services from "./components/Services";
import Facilities from "./components/Facilities";
import Membership from "./components/Membership";
import Branches from "./components/Branches";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Results from "./components/Results";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    // Intersection Observer for reveal animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 },
    );

    document.querySelectorAll(".reveal").forEach((el) => {
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <StatsStrip />
      <Ticker />
      <About />
      <Services />
      <Facilities />
      <Reviews />
      <Membership />
      <Branches />
      <Results />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
