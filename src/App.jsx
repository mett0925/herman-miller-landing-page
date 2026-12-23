import { useLayoutEffect } from "react";
import { initScrollAnimations } from "./animations.js";
import Header from "./sections/Header.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Products from "./sections/Products.jsx";
import Sustainability from "./sections/Sustainability.jsx";
import Showrooms from "./sections/Showrooms.jsx";
import Careers from "./sections/Careers.jsx";
import News from "./sections/News.jsx";
import Footer from "./sections/Footer.jsx";
import SoonNotice from "./components/SoonNotice.jsx";

export default function App() {
  useLayoutEffect(() => {
    const mm = initScrollAnimations();
    return () => mm.revert();
  }, []);

  return (
    <>
      <Header />
      {/* ScrollSmoother layer. Fixed elements (header, menu, notice) stay outside it. */}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Hero />
            <About />
            <Products />
            <Sustainability />
            <Showrooms />
            <Careers />
            <News />
          </main>
          <Footer />
        </div>
      </div>
      <SoonNotice />
    </>
  );
}
