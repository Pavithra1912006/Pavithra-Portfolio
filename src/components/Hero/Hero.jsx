import { useState, useEffect, useRef } from 'react';
import styles from './Hero.module.css';
import profilePhoto from '../../assets/photo.jpg';

const ROLES = [ "Full-Stack Web Engineer",
  "Software Development Enthusiast",
  "Problem-Solving Programmer",
  "Web Application Builder",
  "Backend Systems Developer",
  "Tech Explorer",
  "Code-to-Product Creator",
  "Python & Java Developer",
  "Scalable Solutions Builder",
  "Digital Experience Developer"];

export default function Hero() {
  const [disp, setDisp] = useState('');
  const [idx, setIdx] = useState(0);
  const [del, setDel] = useState(false);
  const [mx, setMx] = useState(50);
  const [my, setMy] = useState(50);
  const ref = useRef(null);

  useEffect(() => {
    const cur = ROLES[idx]; let t;
    if (!del && disp.length < cur.length) t = setTimeout(() => setDisp(cur.slice(0, disp.length + 1)), 75);
    else if (!del && disp.length === cur.length) t = setTimeout(() => setDel(true), 2200);
    else if (del && disp.length > 0) t = setTimeout(() => setDisp(disp.slice(0, -1)), 38);
    else { t = setTimeout(() => { setDel(false); setIdx((i) => (i + 1) % ROLES.length); }, 0); }
    return () => clearTimeout(t);
  }, [disp, del, idx]);

  useEffect(() => {
    const fn = (e) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      setMx(((e.clientX - r.left) / r.width) * 100);
      setMy(((e.clientY - r.top) / r.height) * 100);
    };
    const el = ref.current;
    el?.addEventListener('mousemove', fn);
    return () => el?.removeEventListener('mousemove', fn);
  }, []);

  return (
    <section id="home" className={styles.hero} ref={ref}
      style={{ '--mx': `${mx}%`, '--my': `${my}%` }}>

      {/* Spotlight */}
      <div className={styles.spotlight} />

      {/* Scanline */}
      <div className={styles.scanline} />

      {/* Wireframe corners */}
      <div className={`${styles.c} ${styles.ctL}`} /><div className={`${styles.c} ${styles.ctR}`} />
      <div className={`${styles.c} ${styles.cbL}`} /><div className={`${styles.c} ${styles.cbR}`} />

      {/* Floating stars */}
      <span className={`${styles.star} ${styles.s1}`}>✦</span>
      <span className={`${styles.star} ${styles.s2}`}>✦</span>
      <span className={`${styles.star} ${styles.s3}`}>★</span>

      <div className={`container ${styles.content}`}>
        {/* Left */}
        <div className={styles.left}>
         {/* <p className={styles.tag}>// Computer Science Engineering</p> */}

          <h1 className={styles.name}>
            <span className={styles.nameWhite}>PAVITHRA</span>
            <span className={styles.nameNeon}> B</span>
          </h1>

          <div className={styles.roleRow} aria-live="polite">
            <span className={styles.rolePrefix}>I'm a </span>
            <span className={styles.roleText}>{disp}</span>
            <span className={styles.cursor} aria-hidden="true">_</span>
          </div>

          <p className={styles.bio}>
            I'm a Computer Science Engineering student passionate about Full Stack Development,
            Data Structures &amp; Algorithms, and building real-world web applications using
            <span className={styles.hl}>Next.js</span>,
            <span className={styles.hl}> MERN Stack</span>, and modern web technologies.
          </p>

          <div className={styles.actions}>
            <a href="/Pavithra_Resume.pdf" target="_blank" rel="noreferrer" className="btn-solid" data-cursor>👁 View Resume</a>
            <button className="btn-neon" data-cursor
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View Projects
            </button>
            <button className="btn-ghost" data-cursor
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Contact Me
            </button>
          </div>

          {/* Social links */}
          <div className={styles.socials}>
            <a href="https://github.com/Pavithra1912006" target="_blank" rel="noreferrer" className={styles.social} aria-label="GitHub" data-cursor>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/pavithrabala19" target="_blank" rel="noreferrer" className={styles.social} aria-label="LinkedIn" data-cursor>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </a>
            <a href="mailto:pavithra.b2024cse@sece.ac.in" className={styles.social} aria-label="Email" data-cursor>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg>
              Email
            </a>
          </div>
        </div>

        {/* Right — photo */}
        <div className={styles.right}>
          <div className={styles.photoWrap}>
            <div className={styles.ring1} /><div className={styles.ring2} />
            <div className={styles.photoFrame}>
              <div className={styles.frameTL} /><div className={styles.frameBR} />
              <img src={profilePhoto} alt="Pavithra B — Full Stack Developer" className={styles.photo} />
              <div className={styles.photoGlow} />
            </div>
            <div className={styles.badge}>
              <span className={styles.badgeDot} />Available for Internship
            </div>
            
           
          </div>
        </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <div className={styles.scrollLine} /><span>SCROLL</span>
      </div>
    </section>
  );
}
