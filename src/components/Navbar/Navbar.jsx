import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const NAV = [
  {l:'About',id:'about'},{l:'Skills',id:'skills'},{l:'Experience',id:'experience'},
  {l:'Projects',id:'projects'},{l:'Achievements',id:'achievements'},
  {l:'Certifications',id:'certifications'},{l:'Coding',id:'coding'},{l:'Contact',id:'contact'},
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActive(id); setOpen(false);
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} role="navigation" aria-label="Main navigation">
      <div className={`container ${styles.inner}`}>
        <button className={styles.logo} onClick={() => go('home')} aria-label="Home">
          <span className={styles.lb}>[</span>PB<span className={styles.lb}>]</span>
        </button>
        <ul className={styles.links} role="list">
          {NAV.map((n) => (
            <li key={n.id}>
              <button className={`${styles.link} ${active === n.id ? styles.active : ''}`}
                onClick={() => go(n.id)}>{n.l}</button>
            </li>
          ))}
        </ul>
        <a href="mailto:pavithra.b2024cse@sece.ac.in" className={`btn-neon ${styles.cta}`} data-cursor>Hire Me</a>
        <button className={`${styles.burger} ${open ? styles.open : ''}`}
          onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <span /><span /><span />
        </button>
      </div>
      <div className={`${styles.mobile} ${open ? styles.mobileOpen : ''}`} role="menu">
        {NAV.map((n) => (
          <button key={n.id} className={styles.mobileLink} onClick={() => go(n.id)} role="menuitem">{n.l}</button>
        ))}
      </div>
    </nav>
  );
}
