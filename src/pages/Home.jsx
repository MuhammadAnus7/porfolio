import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";   // <-- new
import Projects from "../components/sections/Projects";
import Skills from "../components/sections/Skills";
import Contact from "../components/sections/Contact";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />      {/* <-- inserted */}
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;