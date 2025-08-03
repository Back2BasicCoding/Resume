import { useEffect } from 'react';
import 'aos/dist/aos.css';
import AOS from 'aos';

import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Military from './components/Military';
import Certifications from './components/Certifications';
import Highlights from './components/Highlights';
import Contact from './components/Contact';
import Navbar from './components/Navbar';

function App() {
  useEffect(() => {
  AOS.init({ duration: 800, once: true });
}, []);

  return (
    <div className="relative text-xl md:text-2xl">
      <div className="absolute inset-0 bg-black opacity-50 -z-10"></div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Military />
      <Certifications />
      <Highlights />
      <Contact />
    </div>
  );
}

export default App;
