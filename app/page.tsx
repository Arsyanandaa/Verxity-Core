import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AppShowcase from "./components/AppShowcase";
import Services from "./components/Services";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Stats from "./components/Stats"; // Pastikan import ini ada

export default function Home() {
  return (
    <main className="min-h-screen bg-bg-main selection:bg-emerald-500 selection:text-white transition-colors duration-300">
      <Navbar />
      
      <Hero />
      
      {/* TARUH STATS DISINI: Biar langsung kelihatan angka kerennya setelah Hero */}
      <Stats /> 
      
      <AppShowcase />
      
      <div id="services"><Services /></div>
      <Process />
      <Projects />
      
      <Testimonials />
      
      <Contact />
      <Footer />
    </main>
  );
}