import Navbar, { Hero, useReveal } from "./components/HeroNav.tsx";
import {
  About,
  Courses,
  Equipment,
  Projects,
  Timeline,
  Testimonials,
  Pricing,
  FAQ,
  Contact,
  Footer,
  BackToTop,
} from "./components/Sections.tsx";

export default function App() {
  useReveal();
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Courses />
        <Equipment />
        <Projects />
        <Timeline />
        <Testimonials />
        <div id="pricing-anchor" />
        <Pricing />
        <div id="faq" />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
