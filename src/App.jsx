import { useEffect, useState } from 'react';
import Cursor from './components/Cursor/Cursor';
import Particles from './components/Particles/Particles';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Achievements from './components/Achievements/Achievements';
import Certifications from './components/Certifications/Certifications';
import CodingProfiles from './components/CodingProfiles/CodingProfiles';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './index.css';
import styles from './App.module.css';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (loading) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.anim,.anim-l,.anim-r').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [loading]);

  if (loading) return (
    <div className={styles.loader}>
      <div className={styles.loaderInner}>
        <div className={styles.loaderRing} />
        <span className={styles.loaderText}>PB</span>
      </div>
      <p className={styles.loaderSub}>Loading Portfolio...</p>
    </div>
  );

  return (
    <>
      <Cursor />
      <Particles />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Certifications />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
