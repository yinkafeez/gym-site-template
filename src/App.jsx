import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Hero from "./component/hero/Hero";
import Header from "./component/header/Header";
import About from "./component/about/About";
import Classes from "./component/classes/Classes";
import Pricing from "./component/membership/Pricing";
import Contact from "./component/contact/Contact";
import Footer from "./component/footer/Footer";

export default function App() {
  useEffect(() => {
    AOS.init({
      // Optional: Configure global settings here
      duration: 1000, // Animation duration in ms
      // once: true, // Whether animation should happen only once
    });
  }, []);
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Classes />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
}
