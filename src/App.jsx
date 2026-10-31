import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a href="#work" className="skip-link">
        Skip to selected work
      </a>
      <Navbar />
      <main id="top">
        <Hero />
        <Work />
        <About />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
