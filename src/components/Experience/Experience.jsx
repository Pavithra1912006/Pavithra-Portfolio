import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className={`section ${styles.s}`}>
      <div className="container">
        <p className="sec-label">Work History</p>
        <h2 className="neon-h">EXPERIENCE</h2>

        <div className={`${styles.card} glass anim`}>
          {/* Left accent */}
          <div className={styles.accent} />

          <div className={styles.body}>
            <div className={styles.top}>
              <div>
                <div className={styles.badge}>Internship</div>
                <h3 className={styles.role}>MERN Stack Developer Intern</h3>
                <p className={styles.company}>Aptitude Guru Hem</p>
              </div>
              <div className={styles.meta}>
                <span className={styles.year}>2025</span>
                <span className={styles.duration}>3 Months</span>
              </div>
            </div>

            <p className={styles.desc}>
              Worked on developing a cosmetic e-commerce platform using the MERN Stack.
              Built responsive frontend interfaces using React, developed backend APIs using
              Node.js and Express, integrated MongoDB database, implemented JWT authentication,
              and participated in deployment activities on AWS.
            </p>

            <div className={styles.highlights}>
              {['Built responsive React UI','Developed REST APIs with Node.js & Express','Integrated MongoDB database','Implemented JWT Authentication','Deployed on AWS'].map((h) => (
                <div key={h} className={styles.highlight}>
                  <span className={styles.hDot}>▸</span>{h}
                </div>
              ))}
            </div>

            <div className={styles.tags}>
              {['React.js','Node.js','Express.js','MongoDB','Git','GitHub','JWT Authentication','AWS'].map((t) => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>

            <div className={styles.actions}>
              <a href="https://precious-mermaid-afbdd0.netlify.app/" target="_blank" rel="noreferrer" className="btn-solid" data-cursor>
                ↗ Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
