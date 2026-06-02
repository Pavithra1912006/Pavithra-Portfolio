import { useState } from 'react';
import styles from './Projects.module.css';
import img1 from '../../assets/img.png';
import img2 from '../../assets/img2.png';

const PROJECTS = [
  {
    num: '01', title: 'Hospital Management System',
    tech: ['Django', 'MongoDB', 'Tailwind CSS', 'MySQL'],
    desc: 'A comprehensive hospital management platform with role-based access control, patient and doctor management, appointment scheduling, and medical records management.',
    features: ['Patient Management','Doctor Management','Appointment Scheduling','Medical Records Management','Role-Based Access Control','CRUD Operations','Responsive Dashboard'],
    github: 'https://github.com/Pavithra1912006/python-_project',
    img: img1, color: '#7c3aed',
  },
  {
    num: '02', title: 'TrendyTints E-Commerce Platform',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    desc: 'A full-featured cosmetic e-commerce platform with product listing, category filtering, cart functionality, user authentication, and order processing.',
    features: ['Product Listing','Category Filtering','Add To Cart','User Authentication','Order Processing','Mobile Responsive Design','REST API Integration'],
    github: 'https://github.com/Pavithra1912006/Ecommmerce-website-Inten',
    img: img2, color: '#39ff14',
  },
];

export default function Projects() {
  const [hov, setHov] = useState(null);

  return (
    <section id="projects" className={`section ${styles.s}`}>
      <div className="container">
        <p className="sec-label">My Work</p>
        <h2 className="neon-h">PROJECTS</h2>

        <div className={styles.grid}>
          {PROJECTS.map((p, i) => (
            <div key={p.num} className={`glass ${styles.card} anim`}
              style={{ transitionDelay: `${i * 0.15}s`, '--pc': p.color }}
              onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>

              {/* Top bar */}
              <div className={styles.cardTop}>
                <span className={styles.cardNum}>{p.num}</span>
                <div className={styles.dots}>
                  <span style={{ background: '#ff5f57' }} />
                  <span style={{ background: '#febc2e' }} />
                  <span style={{ background: '#28c840' }} />
                </div>
              </div>

              {/* Image area */}
              <div className={styles.imgArea}>
                <img src={p.img} alt={p.title} className={styles.imgPhoto} />
                {hov === i && (
                  <div className={styles.overlay}>
                    <a href={p.github} target="_blank" rel="noreferrer"
                      className="btn-neon" data-cursor
                      style={{ fontSize: '0.75rem', padding: '0.5rem 1rem' }}>
                      GitHub
                    </a>
                  </div>
                )}
              </div>

              {/* Body */}
              <div className={styles.body}>
                <h3 className={styles.title}>{p.title}</h3>
                <p className={styles.desc}>{p.desc}</p>

                <div className={styles.features}>
                  {p.features.map((f) => (
                    <span key={f} className={styles.feature}>
                      <span className={styles.fDot} style={{ color: p.color }}>▸</span>{f}
                    </span>
                  ))}
                </div>

                <div className={styles.tags}>
                  {p.tech.map((t) => (
                    <span key={t} className={styles.tag}
                      style={{ color: p.color, borderColor: `${p.color}33`, background: `${p.color}10` }}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className={styles.actions}>
                  <a href={p.github} target="_blank" rel="noreferrer"
                    className="btn-neon" data-cursor
                    style={{ fontSize: '0.75rem', padding: '0.55rem 1.1rem' }}>
                    ⌥ GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
