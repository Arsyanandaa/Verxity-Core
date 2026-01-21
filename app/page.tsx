import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AppShowcase from "./components/AppShowcase";
import Services from "./components/Services";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Stats from "./components/Stats";
import About from "./components/About"; // <--- Import ini sekarang akan berhasil

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Stats />
      <About /> {/* <-- About Section */}
      <AppShowcase />
      
      {/* Section Bawah (Dark Theme) */}
      <div className="bg-[#0B0F17]">
        <Services />
        <Process />
        <Projects />
        <Testimonials />
      </div>

      <div className="bg-white">
        <Contact />
      </div>
      
      <Footer />
    </main>
  );
}